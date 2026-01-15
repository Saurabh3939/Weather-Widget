import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import SunnyIcon from "@mui/icons-material/Sunny";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import "./InfoBox.css";

const HOT_URL =
  "https://media.istockphoto.com/id/474966771/photo/seascape-and-sun-on-blue-sky.jpg?s=612x612&w=0&k=20&c=weRWMzfrJZId9oDGVgejoSc0cyJzyXViWAKuGFsdzu0=";
const COLD_URL =
  "https://media.istockphoto.com/id/1161435058/photo/beautiful-mountains-in-himachal-pardesh.jpg?s=612x612&w=0&k=20&c=w1ahp8zeKhIORiwOd1QUoVntXGcEsaOPZhkRS0yU3AY=";
const RAINY_URL =
  "https://media.istockphoto.com/id/498063665/photo/rainy-landscape.jpg?s=612x612&w=0&k=20&c=2KhHJguvlQvd83c-CJeOiuEKI323gbtSIf1n2sNdXJc=";

export default function InfoBox({ info }) {
  if (!info) {
    return null;
  }

  const isRainy = info.humidity > 80;
  const isHot = info.temp > 25;

  return (
    <div className='InfoBox'>
      <div className='cardContainer'>
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={isRainy ? RAINY_URL : isHot ? HOT_URL : COLD_URL}
            title={info.city}
          />
          <CardContent>
            <Typography
              gutterBottom
              variant='h5'
              component='div'
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                fontWeight: "600",
              }}
            >
              {info.city}
              {isRainy ? (
                <ThunderstormIcon color='primary' />
              ) : isHot ? (
                <SunnyIcon style={{ color: "orange" }} />
              ) : (
                <AcUnitIcon color='info' />
              )}
            </Typography>
            <Typography
              variant='body2'
              sx={{ color: "text.secondary" }}
              component='div'
            >
              <p>Temperature = {info.temp}&deg;C</p>
              <p>Humidity = {info.humidity}%</p>
              <p>Min Temp = {info.tempMin}&deg;C</p>
              <p>Max Temp = {info.tempMax}&deg;C</p>
              <p>
                The Weather Can Be Described As <b>{info.weather}&nbsp;</b>
                Feels Like {info.feelsLike}&deg;C
              </p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
