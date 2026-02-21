import { useState } from "react";
import { applyToJob } from "../services/datosCandidato";

interface Position {
  id: string;
  title: string;
}

interface Props {
  positions: Position[];
  uuid: string;
  candidateId: string;
  applicationId: number;
}

export const PositionsList = ({
  positions,
  uuid,
  candidateId,
  applicationId
}: Props) => {
  const [githubUrls, setGithubUrls] =
    useState<Record<string, string>>({});
  const [loadingId, setLoadingId] =
    useState<string | null>(null);

  const handleChange = (
    jobId: string,
    value: string
  ) => {
    setGithubUrls((prev) => ({
      ...prev,
      [jobId]: value,
    }));
  };

  const handleSubmit = async (jobId: string) => {
    const repoUrl = githubUrls[jobId];
    if (!repoUrl) return;

    try {
      setLoadingId(jobId);

      await applyToJob({
        uuid,
        jobId,
        candidateId: candidateId,
        applicationId,
        repoUrl,
      });

      alert("Postulación enviada correctamente");
    } catch (error: any) {
      alert("Error al enviar");
    } finally {
      setLoadingId(null);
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
            value={
              githubUrls[position.id] || ""
            }
            onChange={(e) =>
              handleChange(
                position.id,
                e.target.value
              )
            }
            style={inputStyle}
          />

          <button
            onClick={() =>
              handleSubmit(position.id)
            }
            disabled={
              !githubUrls[position.id] ||
              loadingId === position.id
            }
            style={{
              padding: "8px 12px",
              cursor: "pointer",
              opacity:
                !githubUrls[position.id] ||
                loadingId === position.id
                  ? 0.6
                  : 1,
            }}
          >
            {loadingId === position.id
              ? "Enviando..."
              : "Submit"}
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