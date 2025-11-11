import {createInterface} from "node:readline/promises";

const rl = createInterface({
  input:process.stdin,
  output:process.stdout
});

async function dateCheck() {
  try{
    //let dateInput = "aa-aa-aaaa";
    const dateInput = await rl.question("Input current date (ex: 11-11-2025) : ");
    if(dateInput.length > 10){
      console.log("Format tanggal salah !!");
    }
    else if(dateInput[2]!= "-" && dateInput[5] != "-"){
      console.log("Format tanggal salah !!");
    }
    else{
        let dateArray = dateInput.split("-");
        const data1 = parseInt(dateArray[0]);
        const data2 = parseInt(dateArray[1]);
        const data3 = parseInt(dateArray[2]);
        
        if(isNaN(data1)||isNaN(data2)||isNaN(data3)){
          console.log("Format tanggal salah !");
        }
        else if(dateArray[0]>31 || dateArray[1]>12 || dateArray[2]>10000){
          console.log("Format tanggal salah !");
        }
        else{
          console.log(dateArray[0]+"/"+dateArray[1]+"/"+dateArray[2]);
        }
    }
  }catch(error){
    console.log(error);
  }finally{
    rl.close();
  }
}

dateCheck();