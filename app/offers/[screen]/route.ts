import { offerAmountPattern } from "lib/offers/amount";
import { offerOrigin } from "lib/offers/config";

// Deliberately outside the storefront layout: no trackers, third-party scripts,
// prefetching or GET actions. A fragment never reaches the server's URL log.
export async function GET(
  request: Request,
  { params }: { params: Promise<{ screen: string }> },
) {
  const { screen } = await params;
  if (!offerOrigin() || !["private", "checkout"].includes(screen))
    return new Response(null, { status: 404 });
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Private price · Rozaya Boutique</title>
    <style>body{background:#faf6f0;font:16px/1.6 Arial;color:#292425;margin:0}main{max-width:32rem;margin:6vh auto;padding:24px}h1,h2{color:#4a1520;font:normal 2rem Georgia}button,input{font:inherit;padding:12px;width:100%;box-sizing:border-box;margin:8px 0}button{background:#4a1520;color:#fff;border:0;cursor:pointer}button:disabled{opacity:.5}form{border-top:1px solid #dfd5c6;margin-top:18px;padding:18px 0}small{color:#6e6053}</style></head>
    <body><main><small>ROZAYA BOUTIQUE · LOCAL SIMULATION</small><h1>${screen === "checkout" ? "Checkout preview" : "Your private price"}</h1>
    <p id="notice" role="status">Checking availability…</p>
    <section hidden><h2></h2><p id="terms"></p><p>One piece. No hold. Taxes and shipping are separate. Other discounts don’t apply. No change-of-mind returns, except where required by law. See <a href="/policies/refund-policy">Returns and Refunds</a>.</p>
    <button id="buy" hidden>Continue to simulated checkout</button>
    <form hidden><label>Suggest a higher price (USD)<input inputmode="decimal" required></label><small id="range"></small><p>This replaces your current quote. You won’t be able to use the old link.</p><button>Send revised offer</button></form></section>
    </main><script>
    const token=location.hash.slice(1), checkout=location.pathname.endsWith('/checkout');
    history.replaceState(null,'',location.pathname);
    // Pasting a later counter into the same tab changes only the fragment.
    addEventListener('hashchange',()=>{if(location.hash)location.reload()});
    const el=s=>document.querySelector(s), notice=el('#notice'), section=el('section'), buy=el('#buy'), form=el('form');
    const price=c=>'$'+(c/100).toFixed(2);
    let busy=false;
    async function post(action,amountCents){
      if(busy)return;busy=true;
      document.querySelectorAll('button').forEach(b=>b.disabled=true);
      try {
        const res=await fetch('/api/offers/'+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token,amountCents})});
        const data=await res.json();
        if(data.status!=='quoted'){
          section.hidden=true;
          notice.textContent=({pending:'Your revised offer is awaiting review.',expired:'This quote has expired.',paid:'Simulated payment confirmed.',unavailable:'This piece is no longer available.'})[data.status]||'Unable to use this price. Reopen the latest email and try again.';return;
        }
        if(action==='redeem'&&data.checkoutUrl){location.replace(data.checkoutUrl);return;}
        if(checkout&&!data.checkoutStarted){notice.textContent='Open your private price first.';return;}
        section.hidden=false;
        notice.textContent=checkout?'Not paid. No real order or payment will be taken.':data.amountCents===data.quoteCents?'Offer accepted.':'Counteroffer '+data.counters+' of 3';
        el('h2').textContent=data.title+' · '+price(data.quoteCents);
        el('#terms').textContent='Valid until '+new Date(data.expires).toLocaleString()+' local time, while available.';
        buy.hidden=checkout;form.hidden=checkout||!data.canRaise;
        el('#range').textContent='Above '+price(data.amountCents)+' and below '+price(data.quoteCents)+'.';
        form.onsubmit=e=>{e.preventDefault();
          const amount=el('input').value.trim().match(${offerAmountPattern})?.[1];
          if(!amount){notice.textContent='Enter a dollar amount, like $50 or $50.25.';return;}
          const cents=Math.round(Number(amount.replaceAll(',',''))*100);
          if(cents<=data.amountCents||cents>=data.quoteCents){notice.textContent='Enter a price within the range.';return;}
          post('raise',cents);
        };
      }catch{notice.textContent='Could not confirm. Reopen the latest email to check.';}
      finally{busy=false;document.querySelectorAll('button').forEach(b=>b.disabled=false);}
    }
    buy.onclick=()=>post('redeem');
    if(token)post('view');else notice.textContent='Reopen your private email link.';
    </script></body></html>`,
    {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        "Referrer-Policy": "no-referrer",
        "X-Robots-Tag": "noindex, nofollow",
        "Content-Security-Policy":
          "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
      },
    },
  );
}
