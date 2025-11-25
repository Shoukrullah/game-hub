import useVideo, { VideoShape } from "../hooks/useVideo";
import Spinner from "./Loader/Spinner";
import styles from './Video.module.css'

interface Props {
  id: number | undefined;
}

function Video({ id }: Props) {
  const { data: video, isLoading, error } = useVideo(id!);
  if (isLoading) return <Spinner />;
  if (error) throw error;
  const myVideo = video?.results[0];
  console.log(myVideo)
  if (!myVideo) return;
  return (
    <div className={styles.container}>
      <video src={myVideo.data[480]} poster={myVideo.preview} controls >
        Unfortunately you browser does not support a video file!
      </video>
    </div>
  );
}

export default Video;
