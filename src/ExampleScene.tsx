import { Canvas } from "@react-three/fiber";
import Box from "./Box";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";

function ExampleScene() {
    return (
        <Canvas gl={{ preserveDrawingBuffer: true }}>
            <ambientLight intensity={Math.PI / 2} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} decay={0} intensity={Math.PI} />
            <pointLight position={[-10, -10, -10]} decay={0} intensity={Math.PI} />
            <PerspectiveCamera>
                <Box position={[0, 0, 0]} />
            </PerspectiveCamera>
            <OrbitControls />
        </Canvas>
    )
}

export default ExampleScene;