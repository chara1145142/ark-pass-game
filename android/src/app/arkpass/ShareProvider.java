package app.arkpass;

import android.content.ContentProvider;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.Environment;
import android.os.ParcelFileDescriptor;
import android.provider.MediaStore;
import android.provider.OpenableColumns;
import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;

/** 分享图：只有一张，放在缓存里，借这个入口给别的应用读一次；也负责存进相册。 */
public final class ShareProvider extends ContentProvider {
    private static final String TYPE = "image/jpeg";
    private static final String NAME = "ark-pass.jpg";

    private static File file(Context context) {
        return new File(context.getCacheDir(), NAME);
    }

    /** 把图写进缓存，返回带读取授权的系统分享意图。 */
    static Intent share(Context context, byte[] image, String text) throws IOException {
        try (OutputStream out = new FileOutputStream(file(context))) {
            out.write(image);
        }
        Uri uri = Uri.parse("content://" + context.getPackageName() + ".share/" + System.currentTimeMillis() + "/" + NAME);
        Intent send = new Intent(Intent.ACTION_SEND).setType(TYPE)
                .putExtra(Intent.EXTRA_STREAM, uri)
                .putExtra(Intent.EXTRA_TEXT, text)
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        send.setClipData(android.content.ClipData.newRawUri("", uri));
        return Intent.createChooser(send, null);
    }

    /** 存进相册的「缘缘庄」文件夹，需要安卓 10 以上。 */
    static void save(Context context, byte[] image) throws IOException {
        ContentResolver resolver = context.getContentResolver();
        ContentValues values = new ContentValues();
        values.put(MediaStore.MediaColumns.DISPLAY_NAME, "ark-pass-" + System.currentTimeMillis() + ".jpg");
        values.put(MediaStore.MediaColumns.MIME_TYPE, TYPE);
        values.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/缘缘庄");
        Uri uri = resolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values);
        if (uri == null) throw new IOException("相册不可用");
        try (OutputStream out = resolver.openOutputStream(uri)) {
            if (out == null) throw new IOException("相册不可写");
            out.write(image);
        } catch (IOException error) {
            resolver.delete(uri, null, null);
            throw error;
        }
    }

    @Override
    public ParcelFileDescriptor openFile(Uri uri, String mode) throws FileNotFoundException {
        return ParcelFileDescriptor.open(file(getContext()), ParcelFileDescriptor.MODE_READ_ONLY);
    }

    @Override
    public Cursor query(Uri uri, String[] projection, String selection, String[] args, String order) {
        MatrixCursor cursor = new MatrixCursor(new String[] {OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE});
        cursor.addRow(new Object[] {NAME, file(getContext()).length()});
        return cursor;
    }

    @Override
    public String getType(Uri uri) {
        return TYPE;
    }

    @Override
    public boolean onCreate() {
        return true;
    }

    @Override
    public Uri insert(Uri uri, ContentValues values) {
        throw new UnsupportedOperationException();
    }

    @Override
    public int delete(Uri uri, String selection, String[] args) {
        throw new UnsupportedOperationException();
    }

    @Override
    public int update(Uri uri, ContentValues values, String selection, String[] args) {
        throw new UnsupportedOperationException();
    }
}
