import { Box, Typography, Stack, Link } from "@mui/material";
import { GitHub, LinkedIn, Email } from '@mui/icons-material';

function Footer() {
    const date = new Date().getFullYear();

    const consoleStyle = {
        fontFamily: "monospace",
        //color: "#33ff33", // Console green color
        backgroundColor: "#000",
        padding: "16px",
        width: "100%"
    };

    const linkStyle = {
        fontFamily: "monospace",
        //color: "#33ff33",
        textDecoration: "underline",
        marginLeft: "4px",
        marginRight: "4px"
    };

    return (
        <>
            <Box sx={consoleStyle}>
                <Typography sx={{ fontFamily: "monospace" }}>
                    &gt; connect --social-media
                </Typography>
                <Stack spacing={2} direction="row" sx={{ justifyContent: "center", marginLeft: "20px", marginTop: "8px" }}>
                <Link href="https://github.com/savarobert" color="inherit"><GitHub/></Link>
                <Link href="https://www.linkedin.com/in/savarobert" color="inherit"><LinkedIn/></Link>
                <Link href="mailto:contact@robertsava.com" color="inherit"><Email/></Link>
                </Stack>
                <Typography sx={{ fontFamily: "monospace", marginTop: "16px" }}>
                    {`> echo "© ${date} Robert Sava"`}
                </Typography>
                <Typography sx={{ fontFamily: "monospace", marginTop: "8px" }}>
                    &gt; cat source_info.txt
                </Typography>
                <Typography sx={{ fontFamily: "monospace", marginLeft: "20px" }}>
                    Source code available at:
                    <Link href="https://github.com/savarobert/landing" sx={linkStyle}>
                        github.com/savarobert/landing
                    </Link>
                </Typography>
            </Box>
        </>
    );
}

export default Footer