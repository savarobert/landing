import Grid from '@mui/material/Grid';
import Avatar from '@mui/material/Avatar';
import avatarLogo from '../assets/avatar.jpeg'

function Header() {

    return (
        <>
            <Grid container spacing={2} sx={{ minHeight: 160, alignItems: 'center' }}>
                
                <Grid size={10} sx={{ display: 'flex', justifyContent: 'flex-end' }}><h1>Robert Sava</h1></Grid>
                <Grid size={2} sx={{ display: 'flex', alignItems: 'right', justifyContent: 'flex-end' }}>
                    <Avatar src={avatarLogo} sx={{ width: 48, height: 48 }}/>
                </Grid>
            </Grid>

        </>
    );

}

export default Header