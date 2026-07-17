import React, { useState } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component'

const app = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexDirection: "column",
  marginTop: 50
}
const style = {
  maxWidth: 400,
  height: 30,
  border: "1px solid green",
  margin: 6,
  padding: 8
}

const App = () => {
  const [dataSource, setDataSource] = useState(Array.from({ length: 20 }));
  const [hasMore, setHasMore] = useState(true); 

  const fetchMoreData = () => {
    if (dataSource.length < 200) {
      setTimeout(() => {
        setDataSource(dataSource.concat(Array.from({ length: 20 })))
      }, 500);
    } else{
      setHasMore(false);
    }
  }
  return (
    <div style={app}>
      <InfiniteScroll dataLength={dataSource.length} next={fetchMoreData} hasMore={hasMore} loader={<p style={{textAlign:'center' }}>Loading...</p>}
      endMessage={<p style={{ textAlign: 'center' }}><b>Yay! You have seen it all</b></p>}
      >
        {
          dataSource.map((item, index) => (
            <div style={style} key={index} >
              This is a div #{index + 1} inside InfiniteScroll
            </div>
          ))
        }
      </InfiniteScroll>
    </div>
  )
}

export default App;