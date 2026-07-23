import { Button, Container, Heading, Section, Stack, Text } from "@/components/ui";

export default function NotFound() {
  return (
    <main id="conteudo-principal">
      <Section>
        <Container size="reading">
          <Stack gap="md" align="start">
            <Text size="code" tone="brand">
              ERRO / 404
            </Text>
            <Heading as="h1" size="display-md">
              Este caminho não existe.
            </Heading>
            <Text size="large">
              O endereço pode ter mudado ou ter sido digitado de outra forma.
              A página inicial continua disponível.
            </Text>
            <Button href="/" size="large">
              Voltar ao início
            </Button>
          </Stack>
        </Container>
      </Section>
    </main>
  );
}
