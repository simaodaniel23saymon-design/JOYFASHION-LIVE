import Link from 'next/link'

export default function Home() {
  return (
    <div className="container p-6 text-center">
      <h1 className="text-4xl font-bold">Bem-vindo à Joyfashion</h1>
      <p className="mt-4">A elegância encontra a tecnologia — base pronta.</p>
      <div className="mt-6">
        <Link href="/auth/login"><button className="btn-gold">Entrar / Registar</button></Link>
      </div>
    </div>
  )
}
