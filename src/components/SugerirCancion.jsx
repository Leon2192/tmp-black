import { Box, Typography, Button, Fade } from "@mui/material";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import { useInView } from "react-intersection-observer";

const SuggestSong = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <Box
      ref={ref}
      sx={{
        minHeight: "40vh",
        py: 8,
        px: 2,
        backgroundColor: "#A2BFEA",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      {/* Icono con animación tipo "latido" */}
      <Box
        sx={{
          animation: inView ? "pulseNote 1.5s ease-out" : "none",
          "@keyframes pulseNote": {
            "0%": { transform: "scale(0.9)" },
            "50%": { transform: "scale(1.05)" },
            "100%": { transform: "scale(1)" },
          },
        }}
      >
        <MusicNoteIcon
          sx={{
            fontSize: 60,
            mb: 2,
            color: "#2b4976",
          }}
        />
      </Box>

      {/* Contenido con Fade */}
      <Fade in={inView} timeout={1000}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <Typography
            variant="h4"
            sx={{
              fontFamily: "'Great Vibes', cursive",
              fontWeight: "bold",
              fontSize: { xs: "1.8rem", md: "2.2rem" },
              mb: 2,
              color: "#CF1B1B",
            }}
          >
            ¿Que canciones no pueden faltar?
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: "1rem", md: "1.1rem" },
              fontFamily: "'Great Vibes', cursive",
              fontWeight: "bold",
             
              mb: 4,
              color: "#00000",
            }}
          >
            ¡Ayudanos sugiriendo las canciones que pensás que no pueden faltar en la fiesta!
          </Typography>

          <Button
            component="a"
            href="https://docs.google.com/forms/d/e/1FAIpQLSf59-LbsKfKsKMH-d9Gt7q6xfSue8wgy4ZEyzUCDb4C9w2Qcg/viewform"
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            sx={{
              borderRadius: 999,
              px: 4,
              backgroundColor: "#fff",
              color: "#CF1B1B",
              boxShadow: "none",
              "&:hover": {
                backgroundColor: "#fff",
                border: "2px solid #d1c4e9",
                color: "#4a148c",
              },
            }}
          >
            Sugerir canción
          </Button>
        </Box>
      </Fade>
    </Box>
  );
};

export default SuggestSong;
