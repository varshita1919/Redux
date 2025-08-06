function FirstError(props){
    try{
        // throw new Error("Something Broken........")
    }catch{
        return <p>Some error ocurred in first component</p>
    }
    return(
        <div>
            <h2>This is first component from error folder</h2>
            <h3>{props.name}</h3>
        </div>
    )
}
export default FirstError;