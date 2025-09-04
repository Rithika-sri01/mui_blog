import { Button, Card, CardActions, CardContent, Divider, Grid, Typography } from '@mui/material'
import React from 'react'

const Post = () => {
  return (
    <>
    <Card sx={{
        backgroundImage: 'url(https://wallpapers.com/images/hd/deep-into-the-vibrant-green-7ve7q42skuif8ss6.jpg)',
        color:'black',
        backgroundPosition:'centre',
        backgroundSize:'cover',
        padding:2
    }}>
        <CardContent>
            <Typography variant='h2'>Tittle of The Blog Post</Typography>
            <Typography>Description of the particular blog post,of the particular blog post,of the particular blog post.arrhea. It is also used to treat chronic diarrhea in patients with inflammatory bowel disease. Loperamide helps stop diarrhea by slowing down the movements of the intestines..Loperamide is used to control and relieve the symptoms of acute diarrhea. It is also used to treat chronic diarrhea in patients with inflammatory bowel disease. Loperamide helps stop diarrhea by slowing down the movements of the intestines..Loperamide is used to control and relieve the symptoms of acute diarrhea. It is also used to treat chronic diarrhea in patients with inflammatory bowel disease. Loperamide helps stop diarrhea by slowing down the movements of the intestines.Loperamide is used to control and relieve the symptoms of acute diarrhea. It is also used to treat chronic diarrhea in patients with inflammatory bowel disease. Loperamide helps stop diarrhea by slowing down the movements of the intestines.Loperamide is used to control and relieve the symptoms of acute diarrhea. It is also used to treat chronic diarrhea in patients with inflammatory bowel disease. Loperamide helps stop diarrhea by slowing down the movements of the intestines.</Typography>
        </CardContent>
        <CardActions>
            <Button variant='contained' color='primary'>READ MORE</Button>
        </CardActions>
    </Card>

    <Divider/>
    <Grid>
         <Card sx={{
        backgroundImage: 'url(https://wallpapers.com/images/hd/deep-into-the-vibrant-green-7ve7q42skuif8ss6.jpg)',
        color:'black',
        backgroundPosition:'centre',
        backgroundSize:'cover',
        padding:2
    }}>
        <CardContent>
            <Typography variant='h2'>Tittle of The Blog Post</Typography>
            <Typography>Description of the particular blog post,ng down the movements of the intestines.Loperamide is used to control and relieve the symptoms of acute diarrhea. It is also used to treat chronic diarrhea in patients with inflammatory bowel disease. Loperamide helps stop diarrhea by slowing down the movements of the intestines.</Typography>
        </CardContent>
        <CardActions>
            <Button variant='contained' color='primary'>READ MORE</Button>
        </CardActions>
    </Card>
    </Grid>
    
    </>
  )
}

export default Post
