import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [kpis, setKpis] = useState({});
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const fetchKPIs = () => {
    if (!startDate || !endDate) return;
    axios
      .get(`http://127.0.0.1:8000/api/kpis/?start_date=${startDate}&end_date=${endDate}`)
      .then((res) => setKpis(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
 
    axios
      .get(`http://127.0.0.1:8000/api/kpis/`)
      .then((res) => setKpis(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: "50px", fontFamily: "Segoe UI, Arial, sans-serif", backgroundColor: "#8fa1c2ff",  borderRadius: "22px", cursor: "pointer",  boxShadow: "0 4px 10px rgba(0,0,0,0.2)", transition: "all 0.3s ease", width: "1400px", margin: "0 auto"}}>
  <h1 style={{ 
    textAlign: "center", 
    marginBottom: "30px", 
    color: "#1e3c72", 
    fontSize: "3.5rem",
  
  }}>
    📊 Dashboard de KPIs
  </h1>

  {/* Filtros */}
  <div style={{ 
    marginBottom: "20px", 
    display: "flex", 
    justifyContent: "center", 
    gap: "15px", 
    flexWrap: "wrap", 
      fontSize: "2rem",
  }}>
    <label>
      <strong>Fecha inicio:</strong>{" "}
      <input 
        type="date" 
        value={startDate} 
        onChange={(e) => setStartDate(e.target.value)} 
        style={{ padding: "5px", borderRadius: "6px", border: "1px solid #ccc", fontSize: "1.5rem" }} 
      />
    </label>
    <label>
      <strong>Fecha fin:</strong>{" "}
      <input 
        type="date" 
        value={endDate} 
        onChange={(e) => setEndDate(e.target.value)} 
        style={{ padding: "5px", borderRadius: "6px", border: "1px solid #ccc", fontSize: "1.5rem" }} 
      />
    </label>
    <button 
      onClick={fetchKPIs}
      style={{
        background: "linear-gradient(90deg, #1e3c72, #2a5298)",
        color: "white",
        border: "none",
        padding: "8px 16px",
        borderRadius: "6px",
        cursor: "pointer",
        fontWeight: "bold",
        transition: "0.3s",
        fontSize: "1.5rem"
      }}
      onMouseOver={(e) => e.target.style.opacity = "0.9"}
      onMouseOut={(e) => e.target.style.opacity = "1"}
    >
      Mostrar
    </button>
  </div>


<div style={{ display: "flex", flexDirection: "column", gap: "30px", marginTop: "50px" }}>
 
<div style={{ display: "flex", justifyContent: "space-around", gap: "10px", marginTop: "20px", textAlign: "center" }}>
  <div style={{ flex: "1", width: "100px", height: "120px", background: "#f9f9f9", padding: "10px", borderRadius: "10px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
    <h3 style={{ marginBottom: "10px", background: "linear-gradient(90deg, #1e3c72, #2a5298)", color: "white", padding: "8px", borderRadius: "6px" }}>Ingresos</h3>
    <p style={{ fontSize: "22px", fontWeight: "bold" }}>{kpis.ingresos?.toFixed(2)}</p>
  </div>

  <div style={{ flex: "1", minWidth: "150px", height: "120px", background: "#f9f9f9", padding: "10px", borderRadius: "10px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
    <h3 style={{ marginBottom: "10px", background: "linear-gradient(90deg, #1e3c72, #2a5298)", color: "white", padding: "8px", borderRadius: "6px" }}>Costos</h3>
    <p style={{ fontSize: "22px", fontWeight: "bold" }}>{kpis.costos?.toFixed(2)}</p>
  </div>

  <div style={{ flex: "1", minWidth: "150px", height: "120px", background: "#f9f9f9", padding: "10px", borderRadius: "10px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
    <h3 style={{ marginBottom: "10px", background: "linear-gradient(90deg, #1e3c72, #2a5298)", color: "white", padding: "8px", borderRadius: "6px" }}>Gastos</h3>
    <p style={{ fontSize: "22px", fontWeight: "bold" }}>{kpis.gastos?.toFixed(2)}</p>
  </div>

  <div style={{ flex: "1", minWidth: "150px", height: "120px", background: "#f9f9f9", padding: "10px", borderRadius: "10px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
    <h3 style={{ marginBottom: "10px", background: "linear-gradient(90deg, #1e3c72, #2a5298)", color: "white", padding: "8px", borderRadius: "6px" }}>Utilidad</h3>
    <p style={{ fontSize: "22px", fontWeight: "bold" }}>{kpis.utilidad?.toFixed(2)}</p>
  </div>
</div>


<div style={{ 
  display: "flex", 
  justifyContent: "space-around", 
  gap: "20px", 
  marginTop: "20px", 
  textAlign: "center",
  flexWrap: "wrap"
}}>
  <div style={{ 
    flex: "1", 
    minWidth: "150px", 
    height: "120px",
    background: "#f9f9f9", 
    padding: "10px", 
    borderRadius: "10px", 
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)" 
  }}>
    <h3 style={{ 
      marginBottom: "10px", 
      background: "linear-gradient(90deg, #1e3c72, #2a5298)", 
      color: "white", 
      padding: "8px", 
      borderRadius: "6px" 
    }}>
      Margen Utilidad (%)
    </h3>
    <p style={{ fontSize: "22px", fontWeight: "bold" }}>
      {kpis.margen_utilidad?.toFixed(2)}
    </p>
  </div>

  <div style={{ 
    flex: "1", 
    minWidth: "150px", 
    background: "#f9f9f9", 
    height: "120px",
    padding: "10px", 
    borderRadius: "10px", 
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)" 
  }}>
    <h3 style={{ 
      marginBottom: "10px", 
      background: "linear-gradient(90deg, #1e3c72, #2a5298)", 
      color: "white", 
      padding: "8px", 
      borderRadius: "6px" 
    }}>
      Margen Bruto (%)
    </h3>
    <p style={{ fontSize: "22px", fontWeight: "bold" }}>
      {kpis.margen_bruto?.toFixed(2)}
    </p>
  </div>

  <div style={{ 
    flex: "1", 
    minWidth: "150px", 
    height: "120px",
    background: "#f9f9f9", 
    padding: "10px", 
    borderRadius: "10px", 
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)" 
  }}>
    <h3 style={{ 
      marginBottom: "10px", 
      background: "linear-gradient(90deg, #1e3c72, #2a5298)", 
      color: "white", 
      padding: "8px", 
      borderRadius: "6px" 
    }}>
      Margen Neto (%)
    </h3>
    <p style={{ fontSize: "22px", fontWeight: "bold" }}>
      {kpis.margen_neto?.toFixed(2)}
    </p>
  </div>

  <div style={{ 
    flex: "1", 
    minWidth: "150px", 
    height: "120px",
    background: "#f9f9f9", 
    padding: "10px", 
    borderRadius: "10px", 
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)" 
  }}>
    <h3 style={{ 
      marginBottom: "10px", 
      background: "linear-gradient(90deg, #1e3c72, #2a5298)", 
      color: "white", 
      padding: "8px", 
      borderRadius: "6px" 
    }}>
      ROI (%)
    </h3>
    <p style={{ fontSize: "22px", fontWeight: "bold" }}>
      {kpis.roi?.toFixed(2)}
    </p>
  </div>
</div>


<div style={{ 
  display: "flex", 
  justifyContent: "space-around", 
  gap: "20px", 
  marginTop: "20px", 
  textAlign: "center",
  flexWrap: "wrap" 
}}>
  <div style={{ 
    flex: "1", 
    minWidth: "150px", 
    height: "120px",
    background: "#f9f9f9", 
    padding: "10px", 
    borderRadius: "10px", 
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)" 
  }}>
    <h3 style={{ 
      marginBottom: "10px", 
      background: "linear-gradient(90deg, #1e3c72, #2a5298)", 
      color: "white", 
      padding: "8px", 
      borderRadius: "6px" 
    }}>
      Gastos Ratio (%)
    </h3>
    <p style={{ fontSize: "22px", fontWeight: "bold" }}>
      {kpis.gastos_ratio?.toFixed(2)}
    </p>
  </div>

  <div style={{ 
    flex: "1", 
    minWidth: "150px", 
    height: "120px",
    background: "#f9f9f9", 
    padding: "10px", 
    borderRadius: "10px", 
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)" 
  }}>
    <h3 style={{ 
      marginBottom: "10px", 
      background: "linear-gradient(90deg, #1e3c72, #2a5298)", 
      color: "white", 
      padding: "8px", 
      borderRadius: "6px" 
    }}>
      Punto Equilibrio (%)
    </h3>
    <p style={{ fontSize: "22px", fontWeight: "bold" }}>
      {kpis.punto_equilibrio?.toFixed(2)}
    </p>
  </div>

  <div style={{ 
    flex: "1", 
    minWidth: "150px", 
    height: "120px",
    background: "#f9f9f9", 
    padding: "10px", 
    borderRadius: "10px", 
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)" 
  }}>
    <h3 style={{ 
      marginBottom: "10px", 
      background: "linear-gradient(90deg, #1e3c72, #2a5298)", 
      color: "white", 
      padding: "8px", 
      borderRadius: "6px" 
    }}>
      Eficiencia en Compras (%)
    </h3>
    <p style={{ fontSize: "22px", fontWeight: "bold" }}>
      {kpis.eficiencia_compras?.toFixed(2)}
    </p>
  </div>

  <div style={{ 
    flex: "1", 
    minWidth: "150px", 
    height: "120px",
    background: "#f9f9f9", 
    padding: "10px", 
    borderRadius: "10px", 
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)" 
  }}>
    <h3 style={{ 
      marginBottom: "10px", 
      background: "linear-gradient(90deg, #1e3c72, #2a5298)", 
      color: "white", 
      padding: "8px", 
      borderRadius: "6px" 
    }}>
      Flujo Operativo
    </h3>
    <p style={{ fontSize: "22px", fontWeight: "bold" }}>
      {kpis.flujo_operativo?.toFixed(2)}
    </p>
  </div>
</div>



</div>

</div>
  );
}

export default App;




