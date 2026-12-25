"use strict";
/* Only constant synthetic example data. No network, storage, user inputs, real import or integration. */
const model = Object.freeze({ starting: 600, firstReceipt: 500, liabilities: 1500, laterReceipt: 1200, hypotheticalExtra: 400 });
const money = n => (n < 0 ? "−" : "") + new Intl.NumberFormat("pt-BR", { style:"currency", currency:"BRL", maximumFractionDigits:0, minimumFractionDigits:0 }).format(Math.abs(n));
function forecast(extra=0){
  const today=model.starting, five=today+model.firstReceipt+extra, ten=five-model.liabilities, fifteen=ten+model.laterReceipt;
  return {today,five,ten,fifteen,lowest:Math.min(today,five,ten,fifteen)};
}
if (typeof module !== "undefined") module.exports={model,forecast};
if (typeof document !== "undefined") {
  const $ = id => document.getElementById(id);
  let current=0, unlocked=0, simulated=false;
  function render() {
    const f=forecast(simulated?model.hypotheticalExtra:0);
    $("low-balance").textContent=money(f.lowest);
    $("low-balance").className="prumo-value "+(f.lowest<0?"expense":"attention-value");
    $("low-date").textContent=simulated?"No dia 10: sem margem de segurança.":"No dia 10, antes do recebimento seguinte.";
    $("risk-tag").textContent=simulated?"Atenção · simulado":"Risco";
    $("risk-tag").className="status "+(simulated?"attention":"risk");
    $("gauge-title").textContent="Prumo de projeção: "+(simulated?"atenção; saldo zero no dia 10":"risco; saldo negativo no dia 10");
    $("needle").setAttribute("transform","rotate("+(simulated?"0":"-48")+" 75 71)");
    $("balance-today").textContent=money(f.today);
    $("balance-five").textContent=money(f.five);
    $("balance-ten").textContent=money(f.ten);
    $("balance-ten").classList.toggle("expense",f.ten<0);
    $("balance-fifteen").textContent=money(f.fifteen);
    $("explanation-text").innerHTML=simulated?"Saldo de R$ 600 + recebimento de R$ 500 + hipótese de R$ 400 − aluguel e fatura de R$ 1.500 = <strong>R$ 0</strong> no dia 10. Ainda sem margem de segurança.":"Saldo de R$ 600 + recebimento de R$ 500 − aluguel e fatura de R$ 1.500 = <strong>−R$ 400</strong> no dia 10. O recebimento do dia 15 acontece depois.";
    $("action-title").textContent=simulated?"A falta de caixa foi coberta na simulação.":"Encontre R$ 400 até o dia 10";
    $("action-text").textContent=simulated?"Se houvesse R$ 400 adicionais disponíveis antes do dia 10, o saldo chegaria a zero nesse dia. Ainda faltaria uma margem de segurança.":"Antes do vencimento, confirme se existe dinheiro disponível adicional ou renegocie algum compromisso. O objetivo é impedir que o saldo fique negativo.";
    $("simulate").innerHTML=simulated?"Voltar à previsão original <span aria-hidden=\"true\">↶</span>":"Simular mais R$ 400 disponíveis <span aria-hidden=\"true\">↗</span>";
    $("simulation-note").textContent=simulated?"Hipótese aplicada apenas ao exemplo. Nenhum valor real mudou.":"Simulação, não dinheiro recebido e nem recomendação para contratar crédito.";
  }
  function show(n, focus=true) {
    if(n>unlocked||n<0) return;
    current=n;
    document.querySelectorAll("[data-view]").forEach(e=>{e.hidden=Number(e.dataset.view)!==n;});
    document.querySelectorAll(".step").forEach(e=>{
      const i=Number(e.dataset.step); e.disabled=i>unlocked;
      if(i===n)e.setAttribute("aria-current","step"); else e.removeAttribute("aria-current");
    });
    $("back").hidden=n===0;
    if(focus){const title=document.querySelector("[data-view='"+n+"'] h1"); if(title)title.focus({preventScroll:true}); window.scrollTo({top:0, behavior:"instant"});}
  }
  $("start-demo").addEventListener("click",()=>{unlocked=Math.max(unlocked,1);show(1);});
  $("show-prumo").addEventListener("click",()=>{unlocked=2;render();show(2);});
  $("simulate").addEventListener("click",()=>{simulated=!simulated;render();$("simulation-feedback").textContent=simulated?"Simulação aplicada. Menor saldo zero no dia 10, ainda sem margem de segurança.":"Previsão original: menor saldo negativo de 400 reais no dia 10.";});
  $("restart").addEventListener("click",()=>{unlocked=0;simulated=false;render();$("simulation-feedback").textContent="";document.querySelector(".explanation").open=false;show(0);});
  $("back").addEventListener("click",()=>show(current-1));
  document.querySelectorAll(".step").forEach(e=>e.addEventListener("click",()=>show(Number(e.dataset.step))));
  $("theme-toggle").addEventListener("click",()=>{
    const next=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";
    document.documentElement.setAttribute("data-theme",next);
    $("theme-toggle").setAttribute("aria-label",next==="dark"?"Ativar tema claro":"Ativar tema escuro");
  });
  render();
}
