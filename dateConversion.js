import {createInterface} from "node:readline/promises";
import moment from "moment";

//const moment = require("moment");
const rl = createInterface({
  input:process.stdin,
  output:process.stdout
});

async function dateCheck() {
  try{
    const check = await rl.question("Input current date : ");
    const isValid1 = moment(check,"DD-MM-yyyy", true).isValid();
   
    if(!isValid1){
      console.log("Format tanggal salah !!");
      alert("Format tanggal salah");
    }
    else{
      const mantoel = moment(check, "DD/MM/yyyy").format("DD/MM/yyyy");
      console.log(mantoel);
    }
  }catch(error){
    console.log(error);
  }finally{
    rl.close();
  }
}

dateCheck();

