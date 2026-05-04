const express = require('express');
const { createClient } = require('@supabase/supabase-js');
const app = express();

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

app.get('/', async (req, res) => {
  const { data, error } = await supabase.from('config_live').select('*');
  res.send(error ? "Erreur Supabase" : "Le robot voit tes produits : " + JSON.stringify(data));
});

app.listen(process.env.PORT || 3000, () => console.log('Robot allumé !'));
