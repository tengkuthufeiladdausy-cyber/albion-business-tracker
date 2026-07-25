export default function ConfirmModal({open,title,message,onConfirm,onCancel}) {
  if (!open) return null;

  return (
    <div style={{
      position:"fixed", inset:0,
      background:"rgba(0,0,0,.65)",
      display:"flex",
      alignItems:"center",
      justifyContent:"center",
      zIndex:9999
    }}>
      <div style={{
        width:360,
        padding:24,
        borderRadius:16,
        background:"#11141b",
        border:"1px solid #2b3040",
        color:"#eef0f6",
        textAlign:"center"
      }}>
        <div style={{fontSize:36}}>⚠️</div>
        <h2>{title}</h2>
        <p>{message}</p>
        <div style={{display:"flex",gap:12,justifyContent:"center",marginTop:20}}>
          <button onClick={onCancel}>Cancel</button>
          <button onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  );
}
