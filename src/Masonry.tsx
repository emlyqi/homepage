import Box from "@mui/material/Box";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useState, useEffect } from "react";

function shuffleArray(array: { type: string; src: string; }[]) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

export default function Masonry() {
    const numImages = 19;
    const numVideos = 1;

    const images = Array.from(
        { length: numImages },
        (_, i) => ({ type: "image", src: `/gallery/images/image${i}.JPG` })
    );

    const videos = Array.from(
        { length: numVideos },
        (_, i) => ({ type: "video", src: `/gallery/videos/video${i}.mp4` })
    );

    const allItems = [...images, ...videos];

    const [items, setItems] = useState<{ type: string; src: string }[]>([]);

    useEffect(() => {
        setItems(shuffleArray(allItems));
    }, []);

    const theme = useTheme();
    const xs = useMediaQuery(theme.breakpoints.down("sm"));
    const sm = useMediaQuery(theme.breakpoints.between("sm", "md"));
    const md = useMediaQuery(theme.breakpoints.between("md", "lg"));
    const lg = useMediaQuery(theme.breakpoints.between("lg", "xl"));

    let cols = 5;
    if (xs) cols = 1;
    else if (sm) cols = 2;
    else if (md) cols = 3;
    else if (lg) cols = 4;

    return (
        <Box
            sx={{
                width: "100%",
                mx: "auto",
                p: "2rem",
                overflowX: "hidden",
            }}
        >
            <ImageList variant="masonry" cols={cols} gap={12}>
                {items.map((item, idx) => (
                    <ImageListItem key={idx}>
                        {item.type === "image" ? (
                            <img
                                src={item.src}
                                alt={item.src}
                                loading="lazy"
                                style={{
                                    borderRadius: "0.5rem",
                                    border: "0.1rem solid #FF8724",
                                    width: "100%",
                                    display: "block",
                                }}
                            />
                        ) : (
                            <video
                                src={item.src}
                                controls
                                style={{
                                    borderRadius: "0.5rem",
                                    border: "0.1rem solid #FEC768",
                                    width: "100%",
                                    display: "block",
                                }}
                            />
                        )}
                    </ImageListItem>
                ))}
            </ImageList>
        </Box>
    );
}