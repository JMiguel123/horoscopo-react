import { useState } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [result, setResult] = useState(null)
  const [showResult, setShowResult] = useState(false)

  // Información de los signos zodiacales
  const zodiacSigns = [
    { name: "Aries", dates: "Mar 21 - Abr 19", color: "#FF6B6B", icon: "♈" },
    { name: "Tauro", dates: "Abr 20 - May 20", color: "#FECA57", icon: "♉" },
    { name: "Géminis", dates: "May 21 - Jun 20", color: "#48DBFB", icon: "♊" },
    { name: "Cáncer", dates: "Jun 21 - Jul 22", color: "#FF9FF3", icon: "♋" },
    { name: "Leo", dates: "Jul 23 - Ago 22", color: "#FF9F43", icon: "♌" },
    { name: "Virgo", dates: "Ago 23 - Sep 22", color: "#10AC84", icon: "♍" },
    { name: "Libra", dates: "Sep 23 - Oct 22", color: "#5F27CD", icon: "♎" },
    { name: "Escorpio", dates: "Oct 23 - Nov 21", color: "#EE5A24", icon: "♏" },
    { name: "Sagitario", dates: "Nov 22 - Dic 21", color: "#00D2D3", icon: "♐" },
    { name: "Capricornio", dates: "Dic 22 - Ene 19", color: "#C8D6E5", icon: "♑" },
    { name: "Acuario", dates: "Ene 20 - Feb 18", color: "#54A0FF", icon: "♒" },
    { name: "Piscis", dates: "Feb 19 - Mar 20", color: "#A29BFE", icon: "♓" }
  ]

  // Horóscopos para este mes
  const horoscopes = {
    Aries: "Este mes, Aries, tu energía estará en su punto más alto. Es un buen momento para iniciar proyectos que has estado posponiendo. En el ámbito personal, podrías encontrarte con oportunidades inesperadas que te lleven a nuevas aventuras. Cuida tu salud y no descuides el descanso.",
    Tauro: "Tauro, septiembre te trae estabilidad y oportunidades para crecer financieramente. Es un buen momento para reevaluar tus metas a largo plazo. En el amor, la comunicación será clave para resolver malentendidos. Confía en tu intuición.",
    Géminis: "Géminis, este mes tu curiosidad estará más activa que nunca. Aprovecha para aprender algo nuevo o viajar. Socialmente, tendrás oportunidades para conectar con personas interesantes. Mantén el equilibrio entre trabajo y diversión.",
    Cáncer: "Cáncer, septiembre es un mes para enfocarte en tu hogar y familia. Podrías sentir la necesidad de reorganizar tu espacio vital. En el trabajo, tu sensibilidad te ayudará a resolver conflictos. Cuida tus emociones y no te sobrecargues.",
    Leo: "Leo, este mes tu creatividad brillará. Es un momento ideal para proyectos artísticos o profesionales que requieran tu toque personal. En el amor, tu carisma atraerá miradas. Recuerda ser humilde y escuchar a los demás.",
    Virgo: "Virgo, septiembre te trae claridad mental. Es un buen momento para organizar tus finanzas y establecer rutinas saludables. En el ámbito laboral, tu atención al detalle será apreciada. No seas demasiado crítico contigo mismo.",
    Libra: "Libra, este mes el equilibrio será tu tema principal. Busca armonía en tus relaciones y toma decisiones que beneficien a todos. Socialmente, tendrás oportunidades para expandir tu círculo. Confía en tu capacidad para mediar.",
    Escorpio: "Escorpio, septiembre es un mes de transformación. Podrías sentir la necesidad de dejar atrás lo que ya no te sirve. En el amor, la pasión estará presente. Sé honesto contigo mismo sobre lo que realmente quieres.",
    Sagitario: "Sagitario, este mes tu espíritu aventurero te llevará a explorar nuevos horizontes. Ya sea viajando o aprendiendo, expandirás tus límites. En el trabajo, tu optimismo abrirá puertas. Mantén los pies en la tierra.",
    Capricornio: "Capricornio, septiembre es un mes para enfocarte en tus metas profesionales. Tu disciplina te acercará al éxito. En lo personal, podrías sentir la necesidad de más estructura. No descuides tus relaciones por el trabajo.",
    Acuario: "Acuario, este mes tu mente innovadora estará en su punto máximo. Es un buen momento para proyectos grupales o causas sociales. En el amor, la amistad podría convertirse en algo más. Sé abierto a nuevas experiencias.",
    Piscis: "Piscis, septiembre te trae inspiración y conexión con tu lado espiritual. Es un buen momento para prácticas meditativas o artísticas. En el trabajo, tu intuición te guiará. Protege tu energía emocional."
  }

  // Función para determinar el signo zodiacal basado en la fecha
  const getZodiacSign = (date) => {
    const day = date.getDate()
    const month = date.getMonth() + 1
    
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return zodiacSigns[0]
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return zodiacSigns[1]
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return zodiacSigns[2]
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return zodiacSigns[3]
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return zodiacSigns[4]
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return zodiacSigns[5]
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return zodiacSigns[6]
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return zodiacSigns[7]
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return zodiacSigns[8]
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return zodiacSigns[9]
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return zodiacSigns[10]
    if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return zodiacSigns[11]
  }

  const calculateHoroscope = () => {
    if (!name || !birthDate) {
      alert("Por favor, completa todos los campos")
      return
    }

    const date = new Date(birthDate)
    const sign = getZodiacSign(date)
    const horoscope = horoscopes[sign.name]
    
    setResult({
      name: name,
      sign: sign,
      horoscope: horoscope
    })
    
    setShowResult(true)
  }

  return (
    <>
      <div className="container">
        <h1>Calculadora de Horóscopo</h1>
        
        <div className="form-container">
          <div className="input-group">
            <label htmlFor="name">Nombre</label>
            <input 
              type="text" 
              id="name" 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              placeholder="Eduardo"
            />
          </div>
          
          <div className="input-group">
            <label htmlFor="birthDate">Fecha de Nacimiento</label>
            <input 
              type="date" 
              id="birthDate" 
              value={birthDate} 
              onChange={(e) => setBirthDate(e.target.value)}
            />
          </div>
          
          <button onClick={calculateHoroscope}>Calcular Horóscopo</button>
        </div>
        
        <div className={`result-container ${showResult ? 'show' : ''}`}>
          {result && (
            <>
              <div className="sign-title">
                <div 
                  className="sign-icon" 
                  style={{ backgroundColor: result.sign.color }}
                >
                  {result.sign.icon}
                </div>
                <div>
                  <div className="sign-name">{result.name}, tu signo es: {result.sign.name}</div>
                  <div className="sign-date">({result.sign.dates})</div>
                </div>
              </div>
              
              <div className="horoscope-text">
                <p><strong>Horóscopo de Septiembre:</strong></p>
                <p>{result.horoscope}</p>
              </div>
              
             
            </>
          )}
        </div>
        
        <div className="footer">
          <p>Tu horóscopo mensual basado en la astrología tradicional</p>
        </div>
      </div>
    </>
  )
}

export default App