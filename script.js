let result = document.getElementById('ans')
const display=(num)=>{
    result.value +=num
}
const allclear=()=>{
    result.value = ""
}
const bakcspace=()=>{
    result.value = result.value.slice(0,-1)
}
const Claculate=()=>{
    try{
        result.value = eval(result.value)
    }catch{
        result.value = 'TypeError'
    }
}