
interface ResourceCardProps {
name: string; 
}

export default function Personnage(props: ResourceCardProps) {
  return (
    <>
      <div>
        <h2>{props.name}</h2>
      </div>
    </>
  );
}

