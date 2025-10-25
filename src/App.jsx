import InstituteCard from './components/InstituteCard'

function App() {
  const institutes = [
    {
      instituteCard: "tecsup",
      key: "tecsup_id",
      name: "Tecsup",
      description: "Tecsup es una organización educativa privada sin fines de lucro, dedicada a formar y capacitar.",
      image: "https://www1.tecsup.edu.pe/sites/default/files/branches/image_mini/lima_0.png"
    },
    {
      instituteCard: "idat",
      key: "idat_id",
      name: "IDAT",
      description: "Instituto de diseño y alta tecnología con más de 35 años liderando el potencial de personas, capacita profesionales innovadoras con personas listas y apasionadas por las nuevas tecnologías.",
      image: "https://cursostotales.com.pe/wp-content/uploads/2022/01/IDAT.jpg"
    },
    {
      instituteCard: "certus",
      key: "certus_id",
      name: "Certus",
      description: "Carreras con futuro laboral! Encuentra las carreras técnicas, certificaciones o cursos libres ahora! - Arequipa - Lima Norte - Piura y contáctanos!",
      image: "https://www.certus.edu.pe/wp-content/uploads/2019/01/SJL_400.png"
    },
    {
      instituteCard: "senati",
      key: "senati_id",
      name: "Senati",
      description: "Servicio Nacional de Adiestramiento en Trabajo Industrial. SENATI lleva 62 años brindando la mejor educación para las ocupaciones profesionales.",
      image: "https://www.businessempresarial.com.pe/wp-content/uploads/2021/07/senati_es_el_instituto_mas_recordado_de_lima_2.jpg"
    }
  ];

  return (
    <section className="py-4">
      <div className="container">
        <h1 className="mb-4">Tecsupino App</h1>
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {institutes.map((institute) => (
            <InstituteCard 
              key={institute.key}
              institute={institute}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default App