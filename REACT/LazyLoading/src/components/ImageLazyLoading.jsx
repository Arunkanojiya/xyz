function ImagelazyLoading() {
  const images = [
    "https://picsum.photos/id/1018/800/600",
    "https://picsum.photos/id/1025/800/600",
    "https://picsum.photos/id/1035/800/600",
    "https://picsum.photos/id/1041/800/600",
    "https://picsum.photos/id/1050/800/600",
    "https://picsum.photos/id/1062/800/600",
    "https://picsum.photos/id/1074/800/600",
    "https://picsum.photos/id/1075/800/600",
    "https://picsum.photos/id/1076/800/600",
    "https://picsum.photos/id/1077/800/600",
    "https://picsum.photos/id/1078/800/600",
    "https://picsum.photos/id/1079/800/600",
    "https://picsum.photos/id/1071/800/600",
    "https://picsum.photos/id/1072/800/600",
    "https://picsum.photos/id/1073/800/600",
    "https://picsum.photos/id/1080/800/600",
    "https://picsum.photos/id/1088/800/600",
    "https://picsum.photos/id/1087/800/600",
    "https://picsum.photos/id/1089/800/600",

  ];

  return (
    <div>
      <h2 style={{textAlign:"center"}}>Scroll down to see lazy loaded images</h2>
      <p style={{textAlign:"center"}}>⬇️ Keep scrolling...</p>

      {images.map((src, index) => (
        <div key={index} style={{ marginBottom: "50px" }}>
          <img
            src={src}
            alt={`Lazy loaded example ${index + 1}`}
            loading="lazy"
            width="800"
            height="600"
            style={{
              display: "block",
              margin: "0 auto",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            }}
          />
        </div>
      ))}
    </div>
  );
}

export default ImagelazyLoading;
