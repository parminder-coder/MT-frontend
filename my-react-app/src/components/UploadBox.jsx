import { Upload } from "lucide-react";

export default function UploadBox({ label }) {
  return (
    <div className="upload-box">
      <Upload size={24} />
      <p>Drag & drop {label}</p>
    </div>
  );
}
