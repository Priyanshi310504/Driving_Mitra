
function Footer() {
    return (
       <footer style={{
  background: "linear-gradient(to right, #fdfdfdff, #1e81e4ff)",
  color: "black",
  textAlign: "center",
  padding: "20px",
  fontSize: "1rem",
  fontWeight: "500",
  boxShadow: "0 -2px 6px rgba(0, 0, 0, 0.2)",
  marginTop: "auto"
}}>
  &copy; {new Date().getFullYear()} Driving Mitra. All rights reserved.
</footer>

    );
}

export default Footer;

