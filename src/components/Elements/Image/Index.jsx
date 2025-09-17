const Image = (props) => {
    const { src, className, alt, width } = props;
    return (
        <img src={src} className={className} alt={alt} width={width}/>
    )
}

export default Image;