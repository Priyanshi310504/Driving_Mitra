function ContactDetails({contactArray})
{
    return(
        <div 
          style={{
            backgroundImage: "url('/bg3.webp')", // 👈 public folder image
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
            minHeight: "100vh",
            padding: "20px"
          }}
        >
          <div 
            style={{
              backgroundColor: "rgba(255,255,255,0.85)", // overlay clarity
              borderRadius: "12px",
              padding: "20px"
            }}
          >
              <table 
                className="table table-success table-striped-columns" 
                border="5"
                style={{
                  backgroundColor: "rgba(255,255,255,0.9)", // table clarity
                  borderRadius: "10px"
                }}
              >
                <thead>
                  <tr>
                    <th className="table-secondary">Name</th>
                    <th className="table-success">E-mail</th>
                    <th className="table-danger">Phone</th>
                    <th className="table-warning">Question</th>
                  </tr>
                </thead>
                <tbody>
                    {
                      contactArray.map((contact)=>{
                          return(
                              <tr key={contact._id}>
                                <td>{contact.name} </td>
                                <td>{contact.email} </td>
                                <td>{contact.phone} </td>
                                <td>{contact.question} </td>
                              </tr>
                          )
                      })
                    }
                </tbody>
              </table>
          </div>
        </div>
    )
}
export default ContactDetails
