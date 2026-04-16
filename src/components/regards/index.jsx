import "./index.css"

//Descopling

//{nameRegards, id} = props 
//function Regards(props) { 
//    return(
//        <>
//        <h2>Bem vindo! {props.nameRegards} {props.id}</h2>
//        </>
//    )
//}

//export default Regards

function Regards({nameRegards, id}) { 
    return(
        <>
        <h2 className="h1">Bem vindo! {nameRegards} {id}</h2>
        </>
    )
}

export default Regards