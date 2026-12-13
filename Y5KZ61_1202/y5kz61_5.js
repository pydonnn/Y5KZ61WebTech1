$(function(){const box=$('#box');const initial={left:300,top:0,width:300,height:100,fontSize:'12pt',opacity:1};
$('#start').on('click',function(){box.stop(true,true).show().css(initial).animate({left:600,width:420,fontSize:'30pt'},600).animate({top:170,width:300,height:110,fontSize:'18pt'},600).animate({left:300,opacity:0.4},600).animate(initial,600,()=>alert('VÉGE'));});
$('#hide').on('click',()=>$('.para').hide(400,()=>{if($('.para:visible').length===0 && !$('#hide').data('done')){$('#hide').data('done',true);alert('Bekezdések elrejtése');}}));
$('#toggle').on('click',()=>box.stop(true,true).slideToggle(400,function(){if(box.is(':visible'))box.animate({left:600},500);}));
});
