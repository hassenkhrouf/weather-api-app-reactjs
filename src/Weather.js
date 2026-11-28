import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
import { useEffect } from "react";
import axios from "axios";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import "moment/min/locales";

function Weather() {
  const [local, setLocal] = useState("ar");
  const [timeDate, setTimeDate] = useState("");
  const [weather, setWeather] = useState({
    number: 0,
    description: "",
    min: 0,
    max: 0,
    icon: "",
  });

  // ==== Handle language change and date localization ====
  const { t, i18n } = useTranslation();
  const handleLanguageChange = () => {
    setLocal(local === "ar" ? "en" : "ar");
  };
  useEffect(() => {
    i18n.changeLanguage(local);
    moment.locale(local);
    setTimeDate(moment().format("dddd, MMMM Do YYYY"));
  }, [local, i18n]);

  useEffect(() => {
    const source = axios.CancelToken.source();
    setTimeDate(moment().format("dddd, MMMM Do YYYY"));
    const apiKey = process.env.REACT_APP_OPENWEATHER_API_KEY;
    if (!apiKey) {
      console.error("Missing REACT_APP_OPENWEATHER_API_KEY configuration.");
      return () => source.cancel();
    }
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?lat=36.806389&lon=10.181667&appid=${apiKey}`,
        { cancelToken: source.token }
      )
      .then((response) => {
        setWeather(response.data);
        const temp = Math.round(response.data.main.temp - 272.15);
        const mintemp = Math.round(response.data.main.temp_min - 272.15);
        const maxtemp = Math.round(response.data.main.temp_max - 272.15);
        const description = response.data.weather[0].description;
        const icon = response.data.weather[0].icon;
        setWeather({
          number: temp,
          description: description,
          min: mintemp,
          max: maxtemp,
          icon: icon,
        });
      })
      .catch(function (error) {
        console.log(error);
      });
    return () => {
      source.cancel();
    };
  }, []);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
      dir={local === "ar" ? "rtl" : "ltr"}
    >
      <Container maxWidth="sm">
        <Card
          sx={{
            backgroundColor: "rgba(28, 58, 91, 0.36)",
            color: "white",
            borderRadius: "12px",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
          }}
        >
          <CardContent>
            <div
              style={{
                display: "flex",
                justifyContent: "start",
                alignItems: "end",

                gap: "16px",
              }}
            >
              <Typography variant="h1" style={{ fontWeight: "600" }}>
                {t("Tunis")}
              </Typography>
              <Typography variant="h6">{timeDate}</Typography>
            </div>
            <hr />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    width: "100px",
                  }}
                  dir={local === "ar" ? "rtl" : "ltr"}
                >
                  <Typography
                    variant="h1"
                    style={{ alignContent: "right", fontWeight: "600" }}
                  >
                    {weather.number}
                  </Typography>
                  <img
                    src={`https://openweathermap.org/img/w/${weather.icon}.png`}
                    alt="weather icon"
                  />
                </div>

                <div>
                  <Typography
                    variant="h6"
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    {t(weather.description)}
                  </Typography>
                </div>
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <Typography variant="h6">
                    {t("Min")}: {weather.min}
                  </Typography>
                  <Typography
                    variant="h6"
                    style={{ marginRight: "10px", marginLeft: "10px" }}
                  >
                    |
                  </Typography>
                  <Typography variant="h6">
                    {t("Max")}: {weather.max}
                  </Typography>
                </div>
              </div>
              <div>
                <CloudIcon style={{ fontSize: "200px" }} />
              </div>
            </div>
          </CardContent>
        </Card>
        <div
          style={{
            width: "100%",
            marginTop: "10px",
            color: "white",
            display: "flex",
            justifyContent: "end",
            alignItems: "center",
          }}
        >
          <Button
            style={{ color: "white" }}
            variant="text"
            onClick={handleLanguageChange}
          >
            {local === "ar" ? "English" : "العربية"}
          </Button>
        </div>
      </Container>
    </div>
  );
}

export default Weather;
