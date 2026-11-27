<h1 align="center">ItsJxsper<span>;</span></h1>

<p align="center">
  <a href="https://itsjxsper.de">
    <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=20&pause=1400&color=E2733A&center=true&vCenter=true&width=620&lines=Java+developer.+Minecraft+%26+backend.;Paper+plugins+that+don't+lag.;Spring+Boot+services+behind+them.;Networks+from+a+single+command+up." alt="Java developer. Minecraft & backend." />
  </a>
</p>

<p align="center">
  <a href="https://itsjxsper.de"><img src="https://img.shields.io/badge/itsjxsper.de-17120F?style=for-the-badge&logo=googlechrome&logoColor=E2733A" alt="Website" /></a>
  <a href="https://www.fiverr.com/itsjxsperdev"><img src="https://img.shields.io/badge/Hire_me_on_Fiverr-E2733A?style=for-the-badge&logo=fiverr&logoColor=17120F" alt="Fiverr" /></a>
  <a href="https://discord.com/users/620987054502838282"><img src="https://img.shields.io/badge/Discord-itsjxsper-17120F?style=for-the-badge&logo=discord&logoColor=E2733A" alt="Discord" /></a>
  <a href="mailto:itsjxsperdev@gmail.com"><img src="https://img.shields.io/badge/Mail-itsjxsperdev@gmail.com-17120F?style=for-the-badge&logo=gmail&logoColor=E2733A" alt="E-Mail" /></a>
</p>

---

```java
package dev.itsjxsper;

@Developer(since = 2022, stack = {"Java", "Spring Boot", "Paper"})
public final class ItsJxsper extends JavaPlugin {

    // TODO: sleep() – low priority
    private final Coffee coffee = Coffee.black();

    @Override
    public void onEnable() {
        getLogger().info("Ready to ship your plugin.");
        clients.forEach(this::ship);
    }
}
```

I'm a Java developer from Germany who fell into Minecraft development in 2022 and never left. Most days I write **Paper plugins**, **Spring Boot services**, or wire the two together with Redis and RabbitMQ. Next to client work on Fiverr I co-own the **Seedstone** network with my team. Currently learning **Kotlin, Ktor and TypeScript**.

## `./gradlew build`

```text
> Task :languages    Java 25 · Kotlin · TypeScript (learning)
> Task :frameworks   Spring Boot · Paper/Bukkit · Velocity · Adventure · Ktor (learning)
> Task :data         PostgreSQL · MongoDB · MySQL · Redis
> Task :messaging    RabbitMQ (+ DLQ) · REST
> Task :infra        Docker · Coolify · MinIO/S3 · Reposilite
> Task :tooling      Gradle KTS · Maven · Git · JetBrains IDEs
> Task :coffee       UP-TO-DATE

BUILD SUCCESSFUL in 4s
```

<p>
  <img src="https://img.shields.io/badge/Java_25-17120F?style=flat-square&logo=openjdk&logoColor=E2733A" alt="Java" />
  <img src="https://img.shields.io/badge/Spring_Boot-17120F?style=flat-square&logo=springboot&logoColor=A3B565" alt="Spring Boot" />
  <img src="https://img.shields.io/badge/Paper_API-17120F?style=flat-square" alt="Paper" />
  <img src="https://img.shields.io/badge/Velocity-17120F?style=flat-square" alt="Velocity" />
  <img src="https://img.shields.io/badge/Kotlin-17120F?style=flat-square&logo=kotlin&logoColor=D8B45A" alt="Kotlin" />
  <img src="https://img.shields.io/badge/PostgreSQL-17120F?style=flat-square&logo=postgresql&logoColor=EDE3D3" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Redis-17120F?style=flat-square&logo=redis&logoColor=E2733A" alt="Redis" />
  <img src="https://img.shields.io/badge/RabbitMQ-17120F?style=flat-square&logo=rabbitmq&logoColor=E2733A" alt="RabbitMQ" />
  <img src="https://img.shields.io/badge/MongoDB-17120F?style=flat-square&logo=mongodb&logoColor=A3B565" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Docker-17120F?style=flat-square&logo=docker&logoColor=EDE3D3" alt="Docker" />
  <img src="https://img.shields.io/badge/Gradle-17120F?style=flat-square&logo=gradle&logoColor=EDE3D3" alt="Gradle" />
  <img src="https://img.shields.io/badge/TypeScript-17120F?style=flat-square&logo=typescript&logoColor=D8B45A" alt="TypeScript" />
</p>

## Selected work

| Project | What it is | Stack |
|---|---|---|
| **[AdvancedReports](https://github.com/ItsJxsper/AdvancedReports)** | Report system for networks: Spring Boot backend, Velocity proxy module and Discord bot across 6 Gradle modules. Dead-letter queue, header-based rate limiting. Team project. | Java 25 · Spring Boot 4.1 · PostgreSQL · Redis · RabbitMQ |
| **ResourcePack** | Custom-content system replacing ItemsAdder: items, blocks, Blockbench entities, fonts and recipes. The backend compiles the pack, pushes it to S3 and syncs every server via RabbitMQ. Webpanel with Discord OAuth2. *Private.* | Spring Boot · Paper · RabbitMQ · MinIO |
| **Auction House** | Cross-server market with auctions and player shops. Spring Boot microservice plus Paper plugin. *In development.* | Spring Boot · Paper |
| **Economy Backend** | Economy service from the SkyEpoke days, now the base layer for the auction house. *Private.* | Spring Boot · Redis · PostgreSQL |
| **Seedstone** | Java-only OneBlock network I co-own: own core plugin with Adventure translations, GUI framework and plugin loader. *In development.* | Paper/Purpur · Velocity · Coolify |
| **RoyalPixels Events** | Event system for the RoyalPixels network, including the Zone Royal free-for-all mode. | Paper |

## `git log --oneline`

```text
a3f9c21 (HEAD -> main) Oct 2026    Seedstone          co-owner · own network & team
7be0d14                Jul 2026    RoyalPixels        developer · event system
0c4e7aa                mid 2025    Fiverr             freelance plugin developer
e51a0c9                Dec 2024    SkyEpoke           co-owner (until Jan 2026)
2d8f6b3                Summer 2024 AceWolf            developer · summer event, login streaks, double jump, community quests
c0ffee1                2022        initial commit     probably a /hello command
```

## Stats

<p>
  <img height="165" src="https://github-readme-stats.vercel.app/api?username=ItsJxsper&show_icons=true&hide_border=false&bg_color=17120F&title_color=E2733A&text_color=EDE3D3&icon_color=A3B565&border_color=3D3027&count_private=true" alt="GitHub stats" />
  <img height="165" src="https://github-readme-stats.vercel.app/api/top-langs/?username=ItsJxsper&layout=compact&hide_border=false&bg_color=17120F&title_color=E2733A&text_color=EDE3D3&border_color=3D3027" alt="Top languages" />
</p>

---

<p align="center">
  <sub>Got a plugin idea? <a href="https://www.fiverr.com/itsjxsperdev">Let's ship it.</a></sub><br />
  <sub><code>java.lang.IllegalStateException: coffee == null</code></sub>
</p>
