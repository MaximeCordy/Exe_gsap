import { gsap } from "gsap";

const timelineExercices = () => {
  const tl = gsap.timeline({ yoyo: true, repeat: -1 });
  const tl2 = gsap.timeline({ yoyo: true, repeat: -1 });
  const tl3 = gsap.timeline({ yoyo: true, repeat: -1 });
  /* -----------------------
    Exercice 1
   -----------------------
   Au chargement de la page, animez la boîte:
    1. Déplacement de 150px vers la droite (1s)
    2. Rotation de 180° (0.8s)
    3. Retour à la position et rotation d'origine (1.2s)
   ----------------------- */
  tl.to(".box-1", {
    x: 150,
    duration: 1,
  });
  tl.to(".box-1 ", {
    rotation: 180,
    duration: 0.8,
  });

  /* -----------------------
    Exercice 2
   -----------------------
    Au chargement de la page, animez la boîte avec des animations qui se chevauchent:
    1. Augmentation de l'échelle de 1 à 1.5 (1s)
    2. Changement de couleur vers le rouge (0.5s) - démarre 0.3s avant la fin de l'animation précédente
    3. Retour à la taille et couleur d'origine (0.8s)
   ----------------------- */
  tl2.to(".box-2", {
    scale: 1.5,
    duration: 1,
  });
  tl2.to(
    ".box-2 ",
    {
      backgroundColor: "red",
      duration: 0.5,
    },
    "-=0.3"
  );

  /* -----------------------
    Exercice 3
   -----------------------
    Au chargement de la page, animez la boîte avec des animations labellisées:
    1. Label "debut" - Déplacement vers le bas de 100px (0.8s)
    2. Label "milieu" - Rotation de 360° (1s)
    3. Animation supplémentaire qui démarre au "milieu" + 0.5s : opacity de 1 à 0.3 puis retour à 1 (1s)

   ----------------------- */
  tl3.addLabel("start").to(".box-3", {
    y: 100,
    duration: 0.8,
  });
  tl3.addLabel("middle").to(".box-3", {
    rotate: 360,
    duration: 1,
  });
  tl3.to(
    ".box-3",
    {
      opacity: 0.3,
      duration: 1,
    },
    "middle+=0.5"
  );
};

export default timelineExercices;
