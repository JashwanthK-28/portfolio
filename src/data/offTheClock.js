import socialNetworkImg from "../assets/movies/TSN.png";
import fightClubImg from "../assets/movies/FC.png";
import pursuitImg from "../assets/movies/POH.png";
import eneImg from "../assets/movies/ENE.png";

export const OFF_THE_CLOCK = {
  eyebrow: "Beyond Code",
  title: "Off the Clock",
  subtitle: "The films and songs I keep going back to.",
};

export const MOVIES = [
  {
    id: "the-social-network",
    title: "The Social Network",
    take: "Proof that one side project can change everything.",
    image: socialNetworkImg,
    gradient: "linear-gradient(135deg, #00E5FF 0%, #0077B6 55%, #0B192C 100%)",
    textColor: "#FFFFFF",
    backBg: "#00E5FF",
    backText: "#000000",
  },
  {
    id: "fight-club",
    number: "02",
    title: "Fight Club",
    take: "The twist that makes you watch it twice.",
    image: fightClubImg,
    gradient: "linear-gradient(135deg, #FF5E5B 0%, #D7263D 55%, #2B0912 100%)",
    textColor: "#FFFFFF",
    backBg: "#FF5E5B",
    backText: "#000000",
  },
  {
    id: "the-pursuit-of-happyness",
    number: "03",
    title: "The Pursuit of Happyness",
    take: "My reminder to keep going.",
    image: pursuitImg,
    gradient: "linear-gradient(135deg, #FFDE00 0%, #F77F00 60%, #7F2D00 100%)",
    textColor: "#FFFFFF",
    backBg: "#FFDE00",
    backText: "#000000",
  },
  {
    id: "ee-nagaraniki-emaindi",
    number: "04",
    title: "Ee Nagaraniki Emaindi",
    take: "Friends, short films and chasing the thing you love.",
    image: eneImg,
    gradient: "linear-gradient(135deg, #B8FF00 0%, #2EC4B6 55%, #114B5F 100%)",
    textColor: "#FFFFFF",
    backBg: "#B8FF00",
    backText: "#000000",
  },
];

/**
 * Add your official Spotify or YouTube track URL in `embedUrl` below.
 * Supported formats:
 *  - YouTube: https://www.youtube.com/watch?v=VIDEO_ID or https://youtu.be/VIDEO_ID
 *    (Plays AUDIO ONLY in a hidden player — no video is shown.)
 *  - Spotify: https://open.spotify.com/track/TRACK_ID
 *    (Renders Spotify's compact audio-only bar.)
 */
export const TRACKS = [
  {
    id: "aari-aari",
    title: "Aari Aari",
    subtitle: "Dhurandhar: The Revenge",
    labelBg: "#FFDE00",
    labelText: "#000000",
    // TODO: Paste the official Spotify or YouTube URL for "Aari Aari" here:
    embedUrl: "",
  },
  {
    id: "mila-mila",
    title: "Mila Mila",
    subtitle: "",
    labelBg: "#00E5FF",
    labelText: "#000000",
    // TODO: Paste the official Spotify or YouTube URL for "Mila Mila" here:
    embedUrl: "",
  },
];
