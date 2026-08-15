import fs from "node:fs";
import path from "node:path";

export const profilePhotoPath = "/images/profile.png";

export function hasProfilePhoto() {
  return fs.existsSync(
    path.join(process.cwd(), "public", "images", "profile.png")
  );
}
