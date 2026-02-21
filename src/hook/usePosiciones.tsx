import { useEffect, useState } from "react";
import { getPosiciones } from "../services/getListaPosicines";
import { getDatos } from "../services/datosCandidato";
import { PositionsList } from "../components/listPosiciones";

interface Position {
  id: number;
  title: string;
}

interface Candidate {
  uuid: string;
  candidateId: string;
}

const email = "acarneri20@gmail.com"

function App() {
  const [positions, setPositions] = useState<Position[]>([]);
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [positionsData, candidateData] = await Promise.all([
          getPosiciones(),
          getDatos(email),
        ]);

        setPositions(positionsData);
        setCandidate({
          uuid: candidateData.uuid,
          candidateId: candidateData.candidateId,
        });
      } catch (error) {
        console.error("Error al cargar datos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  if (loading) return <p>Cargando posiciones...</p>;
  if (!candidate) return <p>Error cargando candidato</p>;

  return (
    <div>
      <h1>Posiciones disponibles</h1>
      <PositionsList
        positions={positions}
        uuid={candidate.uuid}
        candidateId={candidate.candidateId}
      />
    </div>
  );
}

export default App;