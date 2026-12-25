import json, os
from PIL import Image
root=os.path.dirname(os.path.abspath(__file__))
manifest=json.load(open(os.path.join(root,"manifest.json"),encoding="utf-8"))
by_issue={}
for row in manifest:
    by_issue.setdefault(int(row["issue"]),[]).append(row)
out=os.path.join(root,"cards-print"); os.makedirs(out,exist_ok=True)
for issue in sorted(by_issue):
    suffix=f"{issue:02d}"
    sheet=Image.open(os.path.join(root,"sheets",f"issue-{suffix}.png")).convert("RGB")
    rects=json.load(open(os.path.join(root,"sheets",f"issue-{suffix}.json"),encoding="utf-8"))
    rows=by_issue[issue]
    if len(rows)!=len(rects):
        print("mismatch",issue,len(rows),len(rects))
    for row,rect in zip(rows,rects):
        box=(round(rect["left"]*2),round(rect["top"]*2),round(rect["left"]*2+rect["width"]*2),round(rect["top"]*2+rect["height"]*2))
        tile=sheet.crop(box)
        if tile.size!=(700,1400):
            print("size",row["filename"],tile.size)
        tile.save(os.path.join(out,row["filename"]),quality=90)
    print("issue",issue,"done",len(rows))
