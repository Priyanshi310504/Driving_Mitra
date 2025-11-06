function InstructorDetails({instructorArray})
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
                    <th className="table-warning">City</th>
                    <th className="table-warning">Qualification</th>
                    <th className="table-warning">Experience</th>
                    <th className="table-warning">Address</th>


                  </tr>
                </thead>
                <tbody>
                    {
                      instructorArray.map((instructor)=>{
                          return(
                              <tr key={instructor._id}>
                                <td>{instructor.name} </td>
                                <td>{instructor.email} </td>
                                <td>{instructor.phone} </td>
                                <td>{instructor.city} </td>
                                <td>{instructor.qualification} </td>
                                <td>{instructor.experience} </td>
                                <td>{instructor.address} </td>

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
export default InstructorDetails
