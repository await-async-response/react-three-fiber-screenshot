import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useRef } from "react";
import Box from "./Box";
import './App.css';

function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleScreenshot = () => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const dataURL = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = dataURL;
      link.download = "screenshot.png";
      link.click();
    }
  };

  return (
    <div className="app">
      <Canvas
        ref={canvasRef}
        gl={{ preserveDrawingBuffer: true }}
      >
        <ambientLight intensity={Math.PI / 2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} decay={0} intensity={Math.PI} />
        <pointLight position={[-10, -10, -10]} decay={0} intensity={Math.PI} />
        <PerspectiveCamera>
          <Box position={[0, 0, 0]} />
        </PerspectiveCamera>
        <OrbitControls />
      </Canvas>
      <div className="ui">
        <button
          onClick={handleScreenshot}>
          Take Screenshot
        </button>
      </div>
    </div>
  )
}

export default App;
