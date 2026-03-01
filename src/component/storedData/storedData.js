const getItem=()=>{
    const getStrData=localStorage.getItem('data')
    const getData=JSON.parse(getStrData)
    if(getData){
        return getData
    }
    else{
        return {}
    } 
}
const addData=(dataObj)=>{
    const addedData={dataObj}
    const jsonData=JSON.stringify(addedData)
    localStorage.setItem('data',jsonData)
}
export {addData,getItem}