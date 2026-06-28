import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView } from 'react-native';

const categories = [
  'Breakfast','Lunch','Dinner','Dessert','Drinks',
  'Healthy','Fast Food','Arabic','Italian','Seafood'
];

const recipes = [
  {
    id: '1',
    title: 'Chicken Rice',
    category: 'Lunch',
    time: '35 min',
    servings: '2',
    calories: '520',
    difficulty: 'Easy',
    ingredients: ['Chicken', 'Rice', 'Onion', 'Spices', 'Oil'],
    instructions: 'Cook chicken with spices, add rice and water, then leave it until done.'
  },
  {
    id: '2',
    title: 'Pasta',
    category: 'Italian',
    time: '25 min',
    servings: '2',
    calories: '430',
    difficulty: 'Easy',
    ingredients: ['Pasta', 'Tomato sauce', 'Cheese', 'Salt'],
    instructions: 'Boil pasta, prepare sauce, mix together and add cheese.'
  },
  {
    id: '3',
    title: 'Pancakes',
    category: 'Breakfast',
    time: '20 min',
    servings: '3',
    calories: '350',
    difficulty: 'Medium',
    ingredients: ['Flour', 'Milk', 'Eggs', 'Sugar'],
    instructions: 'Mix ingredients and cook small circles on a pan.'
  }
];

export default function App() {
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  if (selectedRecipe) {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.title}>{selectedRecipe.title}</Text>
        <Text>Category: {selectedRecipe.category}</Text>
        <Text>Preparation Time: {selectedRecipe.time}</Text>
        <Text>Servings: {selectedRecipe.servings}</Text>
        <Text>Calories: {selectedRecipe.calories}</Text>
        <Text>Difficulty: {selectedRecipe.difficulty}</Text>

        <Text style={styles.subtitle}>Ingredients</Text>
        {selectedRecipe.ingredients.map((item, index) => (
          <Text key={index}>• {item}</Text>
        ))}

        <Text style={styles.subtitle}>Instructions</Text>
        <Text>{selectedRecipe.instructions}</Text>

        <TouchableOpacity style={styles.button} onPress={() => setSelectedRecipe(null)}>
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Foodie App</Text>

      <Text style={styles.subtitle}>Recipe Categories</Text>
      <FlatList
        horizontal
        data={categories}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <View style={styles.categoryBox}>
            <Text>{item}</Text>
          </View>
        )}
      />

      <Text style={styles.subtitle}>Main Feed</Text>
      {recipes.map((recipe) => (
        <TouchableOpacity
          key={recipe.id}
          style={styles.card}
          onPress={() => setSelectedRecipe(recipe)}
        >
          <Text style={styles.recipeTitle}>{recipe.title}</Text>
          <Text>{recipe.category}</Text>
          <Text>{recipe.time} | {recipe.difficulty}</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.subtitle}>Favorites</Text>
      <Text>Saved favorite recipes will appear here.</Text>

      <Text style={styles.subtitle}>My Recipes</Text>
      <Text>Your personal recipes will appear here.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff8ef',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  categoryBox: {
    padding: 12,
    backgroundColor: '#ffd8a8',
    marginRight: 10,
    borderRadius: 12,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 15,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  recipeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#ff8c42',
    padding: 12,
    borderRadius: 10,
    marginTop: 25,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
