$(function(){
  const money = value => '$' + value.toLocaleString('es-MX');
  $('#currentDate').text(new Date().toLocaleDateString('es-MX',{weekday:'short',day:'numeric',month:'long',year:'numeric'}));

  function showView(view){
    $('.view').removeClass('active-view');
    $('#view-'+view).stop(true,true).fadeIn(180).addClass('active-view');
    $('.nav-link').removeClass('active');
    $('.nav-link[data-view="'+view+'"]').addClass('active');
    const titles={resumen:'Resumen general',ventas:'Análisis de ventas',inventario:'Control de inventario',empleados:'Rendimiento de empleados'};
    $('#pageTitle').text(titles[view] || 'Panel empresarial');
    $('#sidebar').removeClass('open');
  }
  $('.nav-link').on('click',function(e){e.preventDefault();showView($(this).data('view'));});
  $('[data-go]').on('click',function(){showView($(this).data('go'));});
  $('#menuToggle').on('click',function(){$('#sidebar').toggleClass('open');});

  const salesData={labels:['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'],datasets:[{label:'Ventas',data:[22000,26000,24500,31000,28500,35000,33000,39000,36500,42000,43500,48500],borderColor:'#756de0',backgroundColor:'rgba(117,109,224,.12)',fill:true,tension:.38,pointRadius:4,pointHoverRadius:7}]};
  const commonOptions={responsive:true,maintainAspectRatio:false,interaction:{intersect:false,mode:'index'},plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>' Ingresos: '+money(c.parsed.y)}}},scales:{y:{beginAtZero:true,grid:{color:'#f0f0f5'},ticks:{callback:v=>'$'+(v/1000)+'k',font:{size:10}}},x:{grid:{display:false},ticks:{font:{size:10}}}}};
  if(document.getElementById('salesChart')) new Chart(document.getElementById('salesChart'),{type:'line',data:salesData,options:commonOptions});
  if(document.getElementById('salesDetailChart')) new Chart(document.getElementById('salesDetailChart'),{type:'bar',data:{labels:salesData.labels,datasets:[{label:'Ventas',data:salesData.datasets[0].data,backgroundColor:'#8c85e8',borderRadius:5,hoverBackgroundColor:'#5149bd'}]},options:commonOptions});
  if(document.getElementById('employeeChart')) new Chart(document.getElementById('employeeChart'),{type:'bar',data:{labels:['Ana Martínez','Carlos Ruiz','Laura Gómez'],datasets:[{label:'Desempeño',data:[96,91,89],backgroundColor:['#827be5','#79b9a1','#e7b174'],borderRadius:7}]},options:{...commonOptions,indexAxis:'y',scales:{x:{min:0,max:100,grid:{color:'#f0f0f5'},ticks:{callback:v=>v+'%'}},y:{grid:{display:false}}},plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>' Desempeño: '+c.parsed.x+'%'}}}}});

  $('#salesSearch').on('keyup',function(){
    const term=$(this).val().toLowerCase();let visible=0;
    $('#salesTable tbody tr').each(function(){const match=$(this).text().toLowerCase().includes(term);$(this).toggle(match);if(match)visible++;});
    $('#searchMessage').text(visible+' resultado(s).');
  }).on('keydown',function(e){if(e.key==='Escape'){$(this).val('').trigger('keyup');}});
  $('#updateStock').on('click',function(){
    const firstLow=$('#inventoryTable tbody tr').filter(function(){return parseInt($(this).find('.quantity').text(),10)<10;}).first();
    if(firstLow.length){const cell=firstLow.find('.quantity');cell.text(parseInt(cell.text(),10)+10);firstLow.find('.status').removeClass('low').addClass('good').text('Disponible');}
    $('#stockMessage').hide().text('Inventario actualizado correctamente. Se agregaron 10 unidades al primer producto con stock bajo.').fadeIn(350);
    const remaining=$('#inventoryTable .status.low').length;
    if(!remaining)$('#inventoryAlert').slideUp(250);
  });
  $('.kpi-card,.panel').on('mouseenter',function(){$(this).stop(true).animate({marginTop:'-2px'},120);}).on('mouseleave',function(){$(this).stop(true).animate({marginTop:'0px'},120);});
  $('#inventoryAlert').hide().fadeIn(500);
  $(document).on('keydown',function(e){if(e.key==='Escape')$('#sidebar').removeClass('open');});
});