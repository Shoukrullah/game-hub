import useScreenShots from "../hooks/useScreenShots";
import Loader from "./Loader/Loader";
import styles from "./ScreenShots.module.css";

interface Props {
  id: number | undefined;
}

function ScreenShots({ id }: Props) {
  const { data, isLoading, error } = useScreenShots(id!);
  if(isLoading) return <Loader marginTop={100} textAlign="left" />;
  if(error) throw error;
  console.log(data);
  return (
    <figure className={styles.container}>
      {data?.results.map((screenshot) => (
        <img src={screenshot.image} alt="Game screenshot" loading="lazy" key={screenshot.id} />
      ))}
    </figure>
  );
}

export default ScreenShots;
