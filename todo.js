
const duty =  JSON.parse(localStorage.getItem('save')) || [];

screenShow();

function todoList() {
  const searchBar = document.querySelector('.search');
  const searchValue = searchBar.value;
  const timer = document.querySelector('.clock');
  const dater = document.querySelector('.calender');


if(duty.length >= 5) {
  document.querySelector('.full').innerHTML = 'Oops! Your To-Do-box is full 📝✨'
  searchBar.value = '';
  timer.value ='';
  dater.value = '';
  return;
  
}

if(searchValue !== '') {
duty.push({task: searchValue, time: timer.value, date:dater.value});
}

searchBar.value = '';
timer.value ='';
dater.value = '';
localStorage.setItem('save', JSON.stringify(duty));

screenShow();

}

function screenShow() {
  const lists = document.querySelector('.tasks');
  let emptys = '';
  

  for(let i=0; i<duty.length; i++) {
    const fullLists = duty[i];

    const time  = fullLists.time ? `at ${fullLists.time}` : "";
    const date = fullLists.date ? `on ${fullLists.date}` : "";

    const displayTasks = `<li>
    <span class="result"> 
    <span class="job"> ${fullLists.task}</span>
    <span class="time-li"> ${time}</span>
    <span class="date-li"> ${date}</span>

    <button onclick = "remove(${i})">Remove</button>
    </span>
    </li>`
    emptys += displayTasks;
  } lists.innerHTML = emptys;
}

function remove (index) {
  duty.splice(index,1);
  document.querySelector('.full').innerHTML = '';
  localStorage.setItem('save',JSON.stringify(duty));
  screenShow();
}