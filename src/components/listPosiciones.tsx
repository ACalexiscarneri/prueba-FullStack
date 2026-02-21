import { useState } from "react";
import { applyToJob } from "../services/datosCandidato";

interface Position {
  id: number;
  title: string;
}

interface Props {
  positions: Position[];
  uuid: string;
  candidateId: string;
}

export const PositionsList = ({ positions, uuid, candidateId }: Props) => {
  const [githubUrls, setGithubUrls] = useState<Record<number, string>>({});
  const [loadingId, setLoadingId] = useState<number | null>(null);

  const handleChange = (positionId: number, value: string) => {
    setGithubUrls((prev) => ({
      ...prev,
      [positionId]: value,
    }));
  };

const handleSubmit = async (positionId: number) => {
  const repoUrl = githubUrls[positionId];

  if (!repoUrl) return;

  try {
   
    setLoadingId(positionId);

    await applyToJob({
  uuid,
  jobId: String(positionId),
  candidateId,
  repoUrl,
});

    alert("postulacion enviada correctamente");
  } catch (error) {
    console.error(error);
    alert("Error al enviar la postulación");
  }
};

  return (
    <div style={containerStyle}>
      {positions.map((position) => (
        <div key={position.id} style={cardStyle}>
          <h3>{position.title}</h3>

          <input
            type="url"
            placeholder="https://github.com/tu-usuario/mi-repo"
            value={githubUrls[position.id] || ""}
            onChange={(e) =>
              handleChange(position.id, e.target.value)
            }
            style={inputStyle}
          />

           <button
            onClick={() => handleSubmit(position.id)}
            disabled={!githubUrls[position.id] || loadingId === position.id}
            style={{
              padding: "8px 12px",
              cursor: "pointer",
              opacity: !githubUrls[position.id] || loadingId === position.id ? 0.6 : 1,
            }}
          >
            {loadingId === position.id ? "Enviando..." : "Submit"}
          </button>
        </div>
      ))}
    </div>
  );
};

const containerStyle: React.CSSProperties = {
  maxWidth: "600px",
  margin: "40px auto",
  fontFamily: "Arial",
};

const cardStyle: React.CSSProperties = {
  border: "1px solid #ddd",
  padding: "16px",
  marginBottom: "16px",
  borderRadius: "8px",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "8px",
  marginBottom: "10px",
};

