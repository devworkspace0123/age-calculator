let currentAge;
let display;

function calculate(){

  const userAge = document.querySelector('#date');
  let user_ageValue = new Date(userAge.value);


  const year = user_ageValue.getFullYear();
  const month = user_ageValue.getMonth() + 1;
  const day = user_ageValue.getDate() + 1;

  const now = new Date();
  const nowYear = now.getFullYear();
  const nowMonth = now.getMonth() + 1;
  const nowDay = now.getDate() + 1;

  currentAge = nowYear - year;

  if (nowMonth < month){
    currentAge = currentAge - 1;

  }else if (nowMonth === month){
    if (nowDay < day){
      currentAge = currentAge - 1;
    }
  }

  display = `You are ${currentAge} years old`;
  document.querySelector('.result').innerHTML = display;
}
