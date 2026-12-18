import "./styles.css";
import { useRef,useEffect,useState,useCallback , useLayoutEffect} from 'react';

export default function App({max = 60, itemSize = 100}) {

  const topSentinelRef = useRef();
  const bottomSentinelRef = useRef();
  const scrollRef = useRef();
  const scrollNextTop = useRef(0);
  const [indexContent, setIndex] = useState({startIndex:0, endIndex: 20})

  const handleCallback = useCallback((entries, observer) => {
   
    entries.forEach((entry)=>{
      if(!entry.isIntersecting){
        return;
      }
      const direction = entry.target === topSentinelRef.current ? 'up' : 'down';
    
      if(direction === 'up'){
        console.log("up triggered");
        setIndex((prev)=>{
          let startIndex = prev.startIndex - 10;
          let endIndex = prev.endIndex - 10;
          if(startIndex < 0){
            return prev;
          }
          return {...prev, startIndex, endIndex};
        })
  
       scrollNextTop.current = scrollRef.current.scrollTop + (itemSize * 10) + 200
      }else if(direction === 'down'){
        console.log("down triggered");
        setIndex((prev)=>{
          let startIndex = prev.startIndex + 10;
          let endIndex = prev.endIndex + 10;

          if(endIndex > max){
            return prev;
          }
          return {...prev, startIndex, endIndex}
        })
       scrollNextTop.current = scrollRef.current.scrollTop - ( (itemSize * 10)+ 200 )
      } 
    })

  }, [max,itemSize]);

  useEffect(()=>{
    const observer = new IntersectionObserver(handleCallback, { 
      root: scrollRef.current,
      rootMargin: "0px",
      threshold: 0,
    });
    if(topSentinelRef.current !=null && bottomSentinelRef.current!=null){
      observer.observe(topSentinelRef.current);
      observer.observe(bottomSentinelRef.current);
    }
    return ()=>{
      observer.disconnect()
    }
  },[handleCallback])

  useLayoutEffect(()=>{
    scrollRef.current.scrollTop = scrollNextTop.current; 
  },[indexContent])

  return (
    <div className="App">
      <div className="contentContainer" ref={scrollRef}>
        <div ref={topSentinelRef} style={{ height: '1px', width: '100%', flexShrink: 0 }}/>
      {Array.from({ length: max }).slice(indexContent.startIndex, indexContent.endIndex).fill("content").map((content, index) => {
        const itemNumber = indexContent.startIndex + (index+1);
        return (
          <div key={index} className='content'>
            {content} - {itemNumber}
          </div>
        );
      })}
      <div ref={bottomSentinelRef} style={{ height: '1px', flexShrink: 0 }}/>
      </div>
    </div>
  );
}
