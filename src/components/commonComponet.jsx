const CommonComponent = ({ Heading, content, img }) => {
    return (
        <>
            <div>
                <h1>{Heading}</h1>
                <p> {content}</p>
            </div>
            <img src={img} />

        </>

    )
}
export default CommonComponent