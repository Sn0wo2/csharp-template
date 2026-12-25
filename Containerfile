FROM mcr.microsoft.com/dotnet/runtime-deps:11.0-resolute-chiseled

ARG TARGETPLATFORM
COPY $TARGETPLATFORM/csharp-template /app/csharp-template
WORKDIR /app
ENTRYPOINT ["/app/csharp-template"]
