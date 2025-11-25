import { useInView } from "react-intersection-observer";
import Spinner from "./Loader/Spinner"

interface Props {
    fetchNextPage: ()=> void;
    isFetchingNextPage: boolean
}


function FetchMoreGames({fetchNextPage,isFetchingNextPage}: Props) {
    const {ref,inView,entry} = useInView({
        rootMargin: '1px',
        onChange(inView) {
           if(inView) fetchNextPage()
        },
      })
    return (
        <div ref={ref}>
            {isFetchingNextPage && <Spinner  />} 
        </div>
    )
}

export default FetchMoreGames
