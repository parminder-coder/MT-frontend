import { useState } from "react";
import { motion } from "framer-motion";
import Card from "../components/Card";
import Toggle from "../components/Toggle";
import UploadBox from "../components/UploadBox";

export default function Create() {
  const [script, setScript] = useState("");
  const [emotion, setEmotion] = useState("Excited");
  const [language, setLanguage] = useState("English");
  const [watermark, setWatermark] = useState(true);
  const [hd, setHd] = useState(true);
  const [ratio, setRatio] = useState("9:16");
  const [loading, setLoading] = useState(false);

  return (
    <div className="dashboard-grid">
      <Card title="Assets">
        <UploadBox label="Actor Image" />
        <UploadBox label="Product Image" />
      </Card>

      <Card title="AI Configuration">
        <textarea
          value={script}
          onChange={(e) => setScript(e.target.value)}
          className="input-field"
          placeholder="Write your script..."
          rows={4}
        />
        <p className="char-count">{script.length} characters</p>

        <div className="input-group">
          <select value={emotion} onChange={(e) => setEmotion(e.target.value)} className="input-field">
            <option>Excited</option>
            <option>Professional</option>
            <option>Friendly</option>
          </select>
          <select value={language} onChange={(e) => setLanguage(e.target.value)} className="input-field">
            <option>English</option>
            <option>Hindi</option>
          </select>
        </div>

        <div className="controls-row">
          <div className="toggle-group-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
             <Toggle label="Watermark" state={watermark} setState={setWatermark} />
          </div>
          <div className="toggle-group-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
             <Toggle label="HD" state={hd} setState={setHd} />
          </div>
        </div>

        <div className="ratio-container">
          <button onClick={() => setRatio("9:16")} className={`ratio-btn ${ratio === "9:16" ? "active" : ""}`}>9:16</button>
          <button onClick={() => setRatio("16:9")} className={`ratio-btn ${ratio === "16:9" ? "active" : ""}`}>16:9</button>
        </div>
      </Card>

      <Card title="Preview">
        <div className="preview-container">
          <div className="preview-box">
             {loading ? "Generating..." : "No Preview"}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => {
              setLoading(true);
              setTimeout(() => setLoading(false), 3000);
            }}
            className="btn-primary"
          >
            Generate Video
          </motion.button>
        </div>
      </Card>
    </div>
  );
}