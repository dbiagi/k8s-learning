#!/bin/bash

dirname=$(dirname $0)

docker build -t dbiagi/job-app:latest $dirname

docker push dbiagi/job-app:latest
