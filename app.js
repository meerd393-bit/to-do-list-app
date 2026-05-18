let tasks = JSON.parse(localStorage.getItem('t')) || [];
// يجيب البيانات من localstorage
// يحولها من string ل array 
// و مافيش بيانات يعمل  
// array فاضي
// ا
const $ = s => document.querySelector(s);
   //  الدالة $ بتاخد سيلكتور و ترجع العنصر اللي بيطابقه
const render = () => {
 //  الدالة render بتحدث واجهة المستخدم كل مرة بنضيف أو نمسح أو نغير حالة مهمة
 
 localStorage.setItem('t', JSON.stringify(tasks));
// التخزين البيانات في localstorage بعد تحويلها من array ل string  
  
$('#list').innerHTML = tasks.map((t, i) =>
 //  يرجع كل مهمة في ال array على شكل عنصر li في ال html
   
  `<li class="${t.d ? 'done' : ''}" onclick="tasks[${i}].d=!tasks[${i}].d;render()">
    <!-- يعرض نص المهمة مع رمز يشير إلى حالتها (مكتملة أو غير مكتملة) -->
      
      <span>${t.d ? '🟢' : '⚪'} ${t.txt}</span>
      <!-- الرمز "🟢" يشير إلى أن المهمة مكتملة، بينما "⚪" تشير إلى أنها غير مكتملة -->

      <b onclick="event.stopPropagation();tasks.splice(${i},1);render()">✖</b>
      <!-- زر الحذف (✖) الذي يسمح للمستخدم بحذف المهمة من القائمة -->
    </li>`).join('');
    // الدالة map بتتكرر على كل مهمة في ال array و ترجع عنصر li لكل مهمة
    //  الدالة join بتجمع كل العناصر اللي رجعتها ال map في string واحد و تفصل بينهم بفراغ
  
    let d = tasks.filter(x => x.d).length;
    // العدد المهام المكتملة عن طريق فلترة ال array و حساب طول ال array الناتج

  $('#stats').innerHTML = 
  // ابرز إحصائيات المهام، حيث يعرض عدد المهام الكلي، وعدد المهام المكتملة، وعدد المهام المتبقية.
   `<span>الكل: ${tasks.length}</span><span>مكتمل: ${d}</span><span>متبقي: ${tasks.length-d}</span>`;
};

const add = () => { let v = $('#inp').value.trim(); if(v){ tasks.unshift({txt:v, d:false}); $('#inp').value=''; render(); } };
$('#inp').onkeyup = e => e.key == 'Enter' && add();
render();