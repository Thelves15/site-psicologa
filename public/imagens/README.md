# Como Adicionar Suas Próprias Imagens

## 📁 Estrutura de Pastas

Para adicionar suas próprias imagens, coloque-as na pasta `public/imagens/`:

```
public/
└── imagens/
    ├── adultos.png
    ├── adolescentes.png
    ├── casal.png
    ├── familia.png
    ├── marina-hero.png
    └── marina-sobre.png
```

## 🖼️ Imagens Necessárias

### Seção Hero (Apresentação Principal)
- **Arquivo:** `marina-hero.png`
- **Tamanho recomendado:** 800x1000px
- **Descrição:** Foto profissional da psicóloga em ambiente acolhedor

### Seção Sobre
- **Arquivo:** `marina-sobre.png`
- **Tamanho recomendado:** 600x750px
- **Descrição:** Foto da psicóloga para a seção "Sobre Mim"

### Seção Público Atendido
- **Arquivo:** `adultos.png`
- **Tamanho recomendado:** 500x600px
- **Descrição:** Imagem representando adultos em terapia

- **Arquivo:** `adolescentes.png`
- **Tamanho recomendado:** 500x600px
- **Descrição:** Imagem representando adolescentes

- **Arquivo:** `casal.png`
- **Tamanho recomendado:** 500x600px
- **Descrição:** Imagem representando casais em terapia

- **Arquivo:** `familia.png`
- **Tamanho recomendado:** 500x600px
- **Descrição:** Imagem representando famílias

## 🔄 Como Atualizar

1. **Adicione suas imagens** na pasta `public/imagens/`
2. **Renomeie os arquivos** conforme os nomes acima
3. **Atualize os componentes** para usar as imagens locais:

### Para usar imagens locais, altere nos componentes:

**components/psychology/Hero.tsx:**
```tsx
src="/imagens/marina-hero.png"
```

**components/psychology/About.tsx:**
```tsx
src="/imagens/marina-sobre.png"
```

**components/psychology/Audience.tsx:**
```tsx
img: "/imagens/adultos.png"
img: "/imagens/adolescentes.png"
img: "/imagens/casal.png"
img: "/imagens/familia.png"
```

## 📝 Dicas

- Use formatos **PNG** ou **JPG**
- Otimize as imagens para web (compressão)
- Mantenha proporções adequadas
- Teste em diferentes tamanhos de tela

## 🚀 Atualmente

O site está usando imagens do Unsplash como placeholder. Assim que você adicionar suas imagens na pasta `public/imagens/`, elas aparecerão automaticamente no site!
