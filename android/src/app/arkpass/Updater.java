package app.arkpass;

import android.app.Activity;
import android.app.PendingIntent;
import android.content.ActivityNotFoundException;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.PackageInstaller;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import android.widget.Toast;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.function.Consumer;

/** 在线更新：从固定网址下载安装包，再交给系统安装。系统会拒绝签名不同或版本更低的包。 */
final class Updater {
    static final int REQUEST_PERMISSION = 1;
    private static final String ACTION = "app.arkpass.INSTALL_STATUS";

    private final Activity activity;
    private final String url;
    private final Consumer<String> report;
    private boolean busy;
    private boolean closed;

    private final BroadcastReceiver receiver = new BroadcastReceiver() {
        @Override
        public void onReceive(Context context, Intent intent) {
            onStatus(intent);
        }
    };

    Updater(Activity activity, String url, Consumer<String> report) {
        this.activity = activity;
        this.url = url;
        this.report = report;
        IntentFilter filter = new IntentFilter(ACTION);
        if (Build.VERSION.SDK_INT >= 33) activity.registerReceiver(receiver, filter, Context.RECEIVER_NOT_EXPORTED);
        else activity.registerReceiver(receiver, filter);
    }

    void start() {
        if (busy) return;
        busy = true;
        if (!allowed()) {
            Uri self = Uri.parse("package:" + activity.getPackageName());
            try {
                activity.startActivityForResult(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, self), REQUEST_PERMISSION);
                Toast.makeText(activity, R.string.allow_install, Toast.LENGTH_LONG).show();
                return;
            } catch (ActivityNotFoundException ignored) {
                // 没有这个设置页，安装时由系统自己提示
            }
        }
        launch();
    }

    /** 从「安装未知应用」设置页回来：允许了就接着下载。 */
    void onPermissionResult() {
        if (allowed()) launch();
        else finish("blocked");
    }

    private boolean allowed() {
        return activity.getPackageManager().canRequestPackageInstalls();
    }

    private void launch() {
        new Thread(this::download, "ark-update").start();
    }

    void close() {
        closed = true;
        activity.unregisterReceiver(receiver);
    }

    private void finish(String status) {
        activity.runOnUiThread(() -> {
            busy = false;
            if (!closed) report.accept(status);
        });
    }

    private void download() {
        PackageInstaller installer = activity.getPackageManager().getPackageInstaller();
        PackageInstaller.SessionParams params = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
        // 限定只能更新自己，下载到别的应用会直接失败
        params.setAppPackageName(activity.getPackageName());
        int id = -1;
        HttpURLConnection connection = null;
        try {
            connection = (HttpURLConnection) new URL(url).openConnection();
            connection.setConnectTimeout(15000);
            connection.setReadTimeout(30000);
            if (connection.getResponseCode() != 200) throw new IOException("HTTP " + connection.getResponseCode());
            id = installer.createSession(params);
            try (PackageInstaller.Session session = installer.openSession(id)) {
                try (InputStream in = connection.getInputStream(); OutputStream out = session.openWrite("ark-pass.apk", 0, -1)) {
                    byte[] buffer = new byte[65536];
                    for (int count = in.read(buffer); count >= 0; count = in.read(buffer)) out.write(buffer, 0, count);
                    session.fsync(out);
                }
                Intent intent = new Intent(ACTION).setPackage(activity.getPackageName());
                int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0);
                session.commit(PendingIntent.getBroadcast(activity, id, intent, flags).getIntentSender());
            }
        } catch (IOException | RuntimeException error) {
            if (id >= 0) {
                try {
                    installer.abandonSession(id);
                } catch (RuntimeException ignored) {
                    // 会话已经结束
                }
            }
            finish("network");
        } finally {
            if (connection != null) connection.disconnect();
        }
    }

    private void onStatus(Intent intent) {
        int status = intent.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE);
        switch (status) {
            case PackageInstaller.STATUS_PENDING_USER_ACTION:
                // 系统的安装确认框
                Intent confirm = intent.getParcelableExtra(Intent.EXTRA_INTENT);
                activity.startActivity(confirm);
                finish("installing");
                break;
            case PackageInstaller.STATUS_SUCCESS:
                break;
            case PackageInstaller.STATUS_FAILURE_ABORTED:
                finish("cancelled");
                break;
            case PackageInstaller.STATUS_FAILURE_STORAGE:
                finish("storage");
                break;
            case PackageInstaller.STATUS_FAILURE_CONFLICT:
                finish("conflict");
                break;
            default:
                finish("install");
        }
    }
}
