function FeedbackDetails({feedbackArray})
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
                    <th className="table-danger">Rating</th>
                    <th className="table-warning">Remark</th>
                  </tr>
                </thead>
                <tbody>
                    {
                      feedbackArray.map((feedback)=>{
                          return(
                              <tr key={feedback._id}>
                                <td>{feedback.name} </td>
                                <td>{feedback.email} </td>
                                <td>{feedback.rating} </td>
                                <td>{feedback.remark} </td>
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
export default FeedbackDetails
