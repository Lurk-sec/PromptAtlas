const layers=[3,5,5,2].map((n,x)=>Array.from({length:n},(_,i)=>[40+x*107,150+(i-(n-1)/2)*52] as const));
export default function Neural(){return <svg viewBox="0 0 400 300" className="w-full" role="img" aria-label="Schéma d’un réseau de neurones">
{layers.slice(1).flatMap((l,x)=>layers[x].flatMap((a,i)=>l.map((b,j)=>{const d=`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`,k=`${x}-${i}-${j}`;return <g key={k}><path d={d} stroke="#fff" strokeOpacity=".1"/>{(i+j+x)%3===0&&<path d={d} stroke="#BCDCEF" strokeOpacity=".65" strokeWidth="1" className="flow"/>}</g>})))}
{layers.flat().map(([x,y])=><circle key={`${x}-${y}`} cx={x} cy={y} r="7" fill="#171829" stroke="#BCDCEF" strokeWidth="1.5"/>)}</svg>}
