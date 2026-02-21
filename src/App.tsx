import { useEffect, useState } from "react";
import { getPosiciones } from "../src/services/getListaPosicines";
import { getDatos } from "../src/services/datosCandidato";
import { PositionsList } from "../src/components/listPosiciones";

interface Position {
  id: string;
  title: string;
}

interface Candidate {
  uuid: string;
  candidateId:string;
  applicationId: number
}

const email = "acarneri20@gmail.com";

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
          uuid:candidateData.uuid,
          candidateId: candidateData.candidateId,
          applicationId: candidateData.applicationId,
        });
      } catch (error) {
        console.error(error);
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
        applicationId={candidate.applicationId}
      />
    </div>
  );
}

export default App;


