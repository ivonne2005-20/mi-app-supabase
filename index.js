import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://qxujryizuozbetjeuubd.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF4dWpyeWl6dW96YmV0amV1dWJkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgwMzA4ODUsImV4cCI6MjA5MzYwNjg4NX0.g7B19AHrRKepVVkkUZ8fubTpbB1GEEzV3_CcQKNHozY'
const supabase = createClient(supabaseUrl, supabaseKey)
async function obtenerEstudiantes() {
 const { data, error } = await supabase
 .from('estudiantes')
 .select('*')
 if (error) {
 console.log('Error:', error)
 } else {
 console.log('Datos:', data)
 }
}
obtenerEstudiantes()
